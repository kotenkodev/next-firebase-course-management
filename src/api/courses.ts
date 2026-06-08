"use server";

import {
  collection,
  addDoc,
  doc,
  onSnapshot,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  collectionGroup,
  setDoc,
  updateDoc,
  limit,
  deleteDoc,
  writeBatch,
  startAfter,
} from "firebase/firestore";
import { db } from "../config/firebaseConfig";
import { COURSES, findLessonsForCourse } from "../data/db-data";
import { Course } from "@/types/course";
import { convertSnaps } from "@/data/db-utils";
import { Lesson } from "@/types/lesson";

const removeId = (data: Record<string, unknown>) => {
  const newData = { ...data };
  delete newData.id;
  return newData;
};

export const uploadData = async () => {
  try {
    const coursesCollection = collection(db, "courses");

    for (const course of Object.values(COURSES)) {
      const newCourse = removeId(course as unknown as Record<string, unknown>);
      console.log(`Uploading course ${newCourse["description"]}`);
      const courseRef = await addDoc(coursesCollection, newCourse);

      const lessonsCollection = collection(courseRef, "lessons");
      const courseLessons = findLessonsForCourse(course["id"] as string);

      for (const lesson of courseLessons) {
        const newLesson = removeId(
          lesson as unknown as Record<string, unknown>,
        );
        delete newLesson.courseId;
        await addDoc(lessonsCollection, newLesson);
      }
    }
    alert("Data uploaded successfully!");
  } catch (error) {
    console.error("Error uploading data:", error);
    alert("Error uploading data. Check console for details.");
  }
};

export const onReadDoc = async () => {
  try {
    const docRef = doc(db, "courses/4QilEJI86ycfjX8mwh1W");

    // Real-time listener
    onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        console.log("[onSnapshot] Document data:", docSnap.data());
      } else {
        console.log("[onSnapshot] No such document!");
      }
    });

    // One-time fetch
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      console.log("[getDoc] Document data:", docSnap.data());
    } else {
      console.log("[getDoc] No such document!");
    }
  } catch (error) {
    console.error("Error reading document:", error);
  }
};

export const onReadCollection = async () => {
  try {
    const coursesRef = collection(db, "courses");
    const q = query(
      coursesRef,
      where("seqNo", "<=", 20),
      where("url", "==", "angular-forms-course"),
      orderBy("seqNo"),
    );

    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      console.log(doc.id, " => ", doc.data());
    });
  } catch (error) {
    console.error("Error reading collection:", error);
  }
};

export const onReadCollectionGroup = async () => {
  try {
    const lessonsQuery = query(
      collectionGroup(db, "lessons"),
      where("seqNo", "==", 1),
    );
    const querySnapshot = await getDocs(lessonsQuery);
    querySnapshot.forEach((doc) => {
      console.log(doc.id, " => ", doc.data());
    });
  } catch (error) {
    console.error("Error reading collection group:", error);
  }
};

export const loadCoursesByCategory = async (
  category: string,
): Promise<Course[]> => {
  try {
    const coursesRef = collection(db, "courses");
    const q = query(
      coursesRef,
      where("categories", "array-contains", category),
      orderBy("seqNo"),
    );
    const querySnapshot = await getDocs(q);
    const courses: Course[] = convertSnaps<Course>(querySnapshot.docs);

    return courses;
  } catch (error) {
    console.error("Error loading courses by category:", error);
    return [];
  }
};

export const createCourse = async (
  newCourse: Partial<Course>,
  courseId?: string,
) => {
  const coursesRef = collection(db, "courses");
  const q = query(coursesRef, orderBy("seqNo", "desc"), limit(1));
  const snapshot = await getDocs(q);

  const lastCourse = snapshot.docs[0]?.data() as Course | undefined;
  const lastCourseSeqNo = lastCourse?.seqNo ?? 0;

  const courseData = {
    ...newCourse,
    seqNo: lastCourseSeqNo + 1,
  };

  if (courseId) {
    await setDoc(doc(db, "courses", courseId), courseData);
    return { id: courseId, ...courseData };
  } else {
    const docRef = await addDoc(coursesRef, courseData);
    return { id: docRef.id, ...courseData };
  }
};

export const updateCourse = async (
  courseId: string,
  changes: Partial<Course>,
) => {
  try {
    const courseRef = doc(db, "courses", courseId);
    await updateDoc(courseRef, changes);
  } catch (error) {
    console.error("Error updating course:", error);
    throw error;
  }
};

export const deleteCourse = async (courseId: string): Promise<void> => {
  try {
    const batch = writeBatch(db);

    const courseRef = doc(db, "courses", courseId);

    const lessonsCollectionRef = collection(db, "courses", courseId, "lessons");
    const lessonsSnapshot = await getDocs(lessonsCollectionRef);

    lessonsSnapshot.forEach((lessonDoc) => {
      batch.delete(lessonDoc.ref);
    });

    batch.delete(courseRef);

    await batch.commit();
    console.log(
      `Course ${courseId} and its child documents successfully deleted.`,
    );
  } catch (error) {
    console.error("Error deleting course and children:", error);
    throw error;
  }
};

export const findCourseByUrl = async (url: string): Promise<Course | null> => {
  try {
    const coursesRef = collection(db, "courses");

    const coursesQuery = query(coursesRef, where("url", "==", url), limit(1));
    const querySnapshot = await getDocs(coursesQuery);

    if (querySnapshot.empty) {
      console.log(`No course found with url: ${url}`);
      return null;
    }

    return convertSnaps<Course>(querySnapshot.docs)[0];
  } catch (error) {
    console.error("Error finding course by URL:", error);
    throw error;
  }
};

export const findLessonsByCourseId = async (
  courseId: string,
  sortOrder: "asc" | "desc" = "asc",
  pageNumber = 0,
  pageSize = 3,
) => {
  try {
    const lessonsRef = collection(db, "courses", courseId, "lessons");

    const lessonsQuery = query(
      lessonsRef,
      orderBy("seqNo", sortOrder),
      limit(pageSize),
      startAfter(pageNumber * pageSize),
    );
    const querySnapshot = await getDocs(lessonsQuery);

    return convertSnaps<Lesson>(querySnapshot.docs);
  } catch (error) {
    console.error("Error finding lessons for course:", error);
    throw error;
  }
};
