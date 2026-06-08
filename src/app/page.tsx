"use client";

import { loadCoursesByCategory } from "@/api/courses";
import { Course } from "@/types/course";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [beginnerCourses, setBeginnerCourses] = useState<Course[]>([]);
  const [advancedCourses, setAdvancedCourses] = useState<Course[]>([]);

  useEffect(() => {
    const reloadCourses = async () => {
      try {
        const courses = await loadCoursesByCategory("BEGINNER");
        setBeginnerCourses(courses);

        const advanced = await loadCoursesByCategory("ADVANCED");
        setAdvancedCourses(advanced);
      } catch (error) {
        console.error("Error loading courses:", error);
      }
    };
    reloadCourses();
  }, []);

  return (
    <main className="">
      <h1>Beginner Courses</h1>
      <ul>
        {beginnerCourses.map((course) => (
          <li key={course.id}>{course.description}</li>
        ))}
      </ul>

      <h1>Advanced Courses</h1>
      <ul>
        {advancedCourses.map((course) => (
          <li key={course.id}>{course.description}</li>
        ))}
      </ul>
    </main>
  );
}
