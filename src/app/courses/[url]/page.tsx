import { findCourseByUrl, findLessonsByCourseId } from "@/api/courses";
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
} from "@mui/material";
import Image from "next/image";

export default async function CoursePage({
  params,
  searchParams,
}: {
  params: { url: string };
  searchParams: {
    sortOrder: "asc" | "desc";
    pageNumber?: string;
    pageSize?: string;
  };
}) {
  const { url } = await params;
  const { sortOrder, pageNumber, pageSize } = await searchParams;
  console.log(url);

  const course = await findCourseByUrl(url);
  console.log(course);

  const rows = await findLessonsByCourseId(
    course!.id,
    sortOrder,
    parseInt(pageNumber),
    parseInt(pageSize),
  );
  console.log(rows);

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
              {rows.map((row) => (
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
        <Button variant="contained">Load More</Button>
      </Box>
    </Container>
  );
}
