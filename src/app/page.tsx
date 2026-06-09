"use client";

import { deleteCourse, loadCoursesByCategory } from "@/actions/courses";
import CourseCard from "@/components/CourseCard";
import EditCourse from "@/components/EditCourse";
import { useUserStore } from "@/store/userStore";
import { Course } from "@/types/course";
import {
  Box,
  Button,
  Tab,
  Tabs,
  Typography,
  Container,
  Fab,
  Dialog,
  CircularProgress,
} from "@mui/material";
import { PlusIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { AuthGuard } from "@/components/AuthGuard";

export default function HomePage() {
  const user = useUserStore((state) => state.user);
  const [beginnerCourses, setBeginnerCourses] = useState<Course[]>([]);
  const [advancedCourses, setAdvancedCourses] = useState<Course[]>([]);
  const [tabValue, setTabValue] = useState(0);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  console.log(beginnerCourses);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const reloadCourses = async () => {
    try {
      setLoading(true);
      const courses = await loadCoursesByCategory("BEGINNER");
      setBeginnerCourses(courses);

      const advanced = await loadCoursesByCategory("ADVANCED");
      setAdvancedCourses(advanced);
    } catch (error) {
      console.error("Error loading courses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    reloadCourses();
  }, []);

  async function handleDelete(courseId: string): Promise<void> {
    try {
      await deleteCourse(courseId);

      reloadCourses();
    } catch (error) {
      console.error("Error deleting course:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h5" component="h1" align="center">
          <CircularProgress />
        </Typography>
      </Container>
    );
  }

  return (
    <AuthGuard>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Dialog
          open={!!selectedCourse}
          onClose={() => setSelectedCourse(null)}
          sx={{
            "& .MuiDialog-paper": {
              width: "80vw",
              m: 2,
            },
          }}
        >
          {selectedCourse && (
            <EditCourse
              course={selectedCourse}
              onClose={() => setSelectedCourse(null)}
              onUpdated={reloadCourses}
              onDelete={reloadCourses}
            />
          )}
        </Dialog>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            fontWeight="bold"
            color="text.primary"
          >
            All Courses
          </Typography>

          {user?.roles?.admin && (
            <Button
              component={Link}
              href="/create-course"
              variant="contained"
              startIcon={<PlusIcon size={20} />}
              sx={{ borderRadius: 2, px: 3 }}
            >
              Add Course
            </Button>
          )}
        </Box>

        <Box sx={{ width: "100%", mb: 4 }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="course categories"
              textColor="primary"
              indicatorColor="primary"
            >
              <Tab label="Beginner" sx={{ fontWeight: "bold" }} />
              <Tab label="Advanced" sx={{ fontWeight: "bold" }} />
            </Tabs>
          </Box>

          <Box
            sx={{
              mt: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {tabValue === 0 && (
              <Box sx={{ width: "100%", maxWidth: 800 }}>
                {beginnerCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onEdit={setSelectedCourse}
                    onDelete={handleDelete}
                  />
                ))}
                {beginnerCourses.length === 0 && (
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    align="center"
                  >
                    No beginner courses available yet.
                  </Typography>
                )}
              </Box>
            )}

            {tabValue === 1 && (
              <Box sx={{ width: "100%", maxWidth: 800 }}>
                {advancedCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onEdit={setSelectedCourse}
                    onDelete={handleDelete}
                  />
                ))}
                {advancedCourses.length === 0 && (
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    align="center"
                  >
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
          sx={{
            position: "fixed",
            bottom: 32,
            right: 32,
            display: { sm: "none" },
          }}
        >
          <PlusIcon />
        </Fab>
      </Container>
    </AuthGuard>
  );
}
