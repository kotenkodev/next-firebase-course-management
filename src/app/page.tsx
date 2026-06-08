"use client";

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
  collectionGroup 
} from "firebase/firestore";
import { firebase as db } from "./config/firebaseConfig";
import { COURSES, findLessonsForCourse } from "./data/db-data";

export default function Home() {

  const removeId = (data: any) => {
    const newData: any = { ...data };
    delete newData.id;
    return newData;
  }

  const uploadData = async () => {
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

  const onReadDoc = async () => {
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
  }

  const onReadCollection = async () => {
    try {
      const coursesRef = collection(db, "courses");
      const q = query(
        coursesRef,
        where("seqNo", "<=", 20),
        where("url", "==", "angular-forms-course"),
        orderBy("seqNo")
      );

      const querySnapshot = await getDocs(q);
      querySnapshot.forEach((doc) => {
        console.log(doc.id, " => ", doc.data());
      });
    } catch (error) {
      console.error("Error reading collection:", error);
    }
  }

  const onReadCollectionGroup = async () => {
    try {
      const lessonsQuery = query(
        collectionGroup(db, "lessons"), 
        where("seqNo", "==", 1)
      );
      const querySnapshot = await getDocs(lessonsQuery);
      querySnapshot.forEach((doc) => {
        console.log(doc.id, " => ", doc.data());
      });
    } catch (error) {
      console.error("Error reading collection group:", error);
    }
  }

  return (
    <main className="min-h-screen p-24 flex flex-col items-center justify-center gap-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">Firestore Course Manager</h1>
      
      <div className="flex flex-wrap justify-center gap-4 max-w-2xl">
        <button 
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-colors"
          onClick={uploadData}
        >
          Upload Data
        </button>
        
        <button 
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-md transition-colors"
          onClick={onReadDoc}
        >
          Read Single Doc
        </button>
        
        <button 
          className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg shadow-md transition-colors"
          onClick={onReadCollection}
        >
          Read Collection
        </button>
        
        <button 
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-md transition-colors"
          onClick={onReadCollectionGroup}
        >
          Read Collection Group
        </button>
      </div>

      <p className="mt-8 text-sm text-gray-500">
        Open the browser console to see the output of the read operations.
      </p>
    </main>
  );
}
