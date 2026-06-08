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
} from "firebase/firestore";
import { firebase as db } from "../config/firebaseConfig";
import { COURSES, findLessonsForCourse } from "../data/db-data";
import { Course } from "@/types/course";
import { convertSnaps } from "@/data/db-utils";

const removeId = (data: any) => {
  const newData: any = { ...data };
  delete newData.id;
  return newData;
};

export const uploadData = async () => {
  try {
    const coursesCollection = collection(db, "courses");

    for (const course of Object.values(COURSES) as any[]) {
      const newCourse = removeId(course);
      console.log(`Uploading course ${course["description"]}`);
      const courseRef = await addDoc(coursesCollection, newCourse);

      const lessonsCollection = collection(courseRef, "lessons");
      const courseLessons = findLessonsForCourse(course["id"]);

      for (const lesson of courseLessons) {
        const newLesson = removeId(lesson);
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
