import { useUserStore } from "@/store/userStore";
import { Course } from "@/types/course";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import { TrashIcon, EditIcon } from "lucide-react";
import Link from "next/link";

export default function CourseCard({
  course,
  onEdit,
  onDelete,
}: {
  course: Course;
  onEdit: (course: Course) => void;
  onDelete: (courseId: string) => void;
}) {
  const user = useUserStore((state) => state.user);

  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        boxShadow: 3,
        width: "100%",
        mb: 2,
      }}
    >
      <CardMedia
        component="img"
        sx={{
          width: { xs: "100%", sm: 200 },
          height: { xs: 180, sm: "auto" },
          objectFit: "cover",
        }}
        image={course.iconUrl}
        alt={course.description}
      />
      <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h6" component="h2">
            {course.description}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              mb: 2,
            }}
          >
            {course.longDescription}
          </Typography>
          <Typography variant="caption" color="primary" fontWeight="bold">
            {course.lessonsCount} Lessons
          </Typography>
        </CardContent>
        <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
          <Box>
            <Button
              component={Link}
              href={`/courses/${course.url}`}
              size="small"
              variant="outlined"
              color="primary"
              sx={{ mr: 1 }}
            >
              View
            </Button>
            {user?.roles?.admin && (
              <IconButton
                size="small"
                color="primary"
                onClick={() => onEdit(course)}
              >
                <EditIcon size={18} />
              </IconButton>
            )}
          </Box>
          {user?.roles?.admin && (
            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(course.id)}
            >
              <TrashIcon size={18} />
            </IconButton>
          )}
        </CardActions>
      </Box>
    </Card>
  );
}
