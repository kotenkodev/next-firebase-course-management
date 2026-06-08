"use client";

import { loadCoursesByCategory } from "@/api/courses";
import CourseCard from "@/components/CourseCard";
import { Course } from "@/types/course";
import { 
  Box, 
  Button, 
  Tab, 
  Tabs, 
  Typography, 
  Container, 
  Grid, 
  Divider,
  Fab
} from "@mui/material";
import { PlusIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [beginnerCourses, setBeginnerCourses] = useState<Course[]>([]);
  const [advancedCourses, setAdvancedCourses] = useState<Course[]>([]);
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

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
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1" fontWeight="bold" color="text.primary">
          All Courses
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<PlusIcon size={20} />}
          sx={{ borderRadius: 2, px: 3 }}
        >
          Add Course
        </Button>
      </Box>

      <Box sx={{ width: '100%', mb: 4 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            aria-label="course categories"
            textColor="primary"
            indicatorColor="primary"
          >
            <Tab label="Beginner" sx={{ fontWeight: 'bold' }} />
            <Tab label="Advanced" sx={{ fontWeight: 'bold' }} />
          </Tabs>
        </Box>

        <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {tabValue === 0 && (
            <Box sx={{ width: '100%', maxWidth: 800 }}>
              {beginnerCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
              {beginnerCourses.length === 0 && (
                <Typography variant="body1" color="text.secondary" align="center">
                  No beginner courses available yet.
                </Typography>
              )}
            </Box>
          )}

          {tabValue === 1 && (
            <Box sx={{ width: '100%', maxWidth: 800 }}>
              {advancedCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
              {advancedCourses.length === 0 && (
                <Typography variant="body1" color="text.secondary" align="center">
                  No advanced courses available yet.
                </Typography>
              )}
            </Box>
          )}
        </Box>
      </Box>

      <Fab 
        color="primary" 
        aria-label="add" 
        sx={{ position: 'fixed', bottom: 32, right: 32, display: { sm: 'none' } }}
      >
        <PlusIcon />
      </Fab>
    </Container>
  );
}
