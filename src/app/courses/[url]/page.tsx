"use client";

import { findCourseByUrl, findLessonsByCourseId } from "@/actions/courses";
import { Lesson } from "@/types/lesson";
import { Course } from "@/types/course";
import {
  Box,
  Button,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
} from "@mui/material";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { AuthGuard } from "@/components/AuthGuard";

export default function CoursePage() {
  const params = useParams();
  const url = typeof params.url === "string" ? params.url : "";

  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [course, setCourse] = useState<Course | null>(null);

  const pageNumber = 0;
  const pageSize = 3;
  const sortOrder = "asc";

  const [lastPageLoaded, setLastPageLoaded] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsPageLoading(true);
        const fetchedCourse = await findCourseByUrl(url);

        if (fetchedCourse) {
          const rows = await findLessonsByCourseId(
            fetchedCourse.id,
            sortOrder,
            pageNumber,
            pageSize,
          );
          setCourse(fetchedCourse);
          console.log(fetchedCourse);

          setLessons(rows || []);
        }
      } catch (error) {
        console.error("Error fetching course data:", error);
      } finally {
        setIsPageLoading(false);
      }
    };
    fetchData();
  }, [pageNumber, pageSize, sortOrder, url]);

  async function handleLoadMore(
    event: React.MouseEvent<HTMLButtonElement>,
  ): Promise<void> {
    if (!course) return;

    setIsLoadingMore(true);
    setLastPageLoaded((prev) => prev + 1);

    try {
      const moreLessons = await findLessonsByCourseId(
        course.id,
        sortOrder,
        lastPageLoaded + 1,
        pageSize,
      );
      setLessons((prev) => [...prev, ...moreLessons]);
    } catch (error) {
      console.error("Error fetching more lessons:", error);
    } finally {
      setIsLoadingMore(false);
    }
  }

  if (isPageLoading) {
    return (
      <Container maxWidth={false} disableGutters>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            my: 8,
          }}
        >
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (!course) {
    return (
      <Container maxWidth={false} disableGutters>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            my: 8,
            gap: 2,
          }}
        >
          <h2>Course not found</h2>
          <Button variant="contained" href="/">
            Back to Courses
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <AuthGuard>
      <Container
        maxWidth="md"
        sx={{ marginTop: 4, gap: 4, display: "flex", flexDirection: "column" }}
      >
        <Box
          sx={{
            gap: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography variant="h5">{course.description}</Typography>
          <Image
            loading="eager"
            src={course.iconUrl}
            alt={course.description}
            width={300}
            height={200}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            alignItems: "center",
          }}
        >
          {lessons.length === 0 ? (
            <Typography sx={{ my: 4 }}>
              No lessons found for this course yet.
            </Typography>
          ) : (
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>#</TableCell>
                    <TableCell align="left">Description</TableCell>
                    <TableCell align="left">Duration</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {lessons.map((row) => (
                    <TableRow
                      key={row.id}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {row.id}
                      </TableCell>
                      <TableCell align="left">{row.description}</TableCell>
                      <TableCell align="left">{row.duration}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <Button
            onClick={handleLoadMore}
            variant="contained"
            disabled={isLoadingMore}
          >
            {isLoadingMore ? "Loading more..." : "Load More"}
          </Button>
        </Box>
      </Container>
    </AuthGuard>
  );
}
