import { Course } from "@/types/course";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Box
} from "@mui/material";
import { TrashIcon, EditIcon } from "lucide-react";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="180"
        image={course.iconUrl}
        alt={course.description}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="h2" noWrap>
          {course.description}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          mb: 2
        }}>
          {course.longDescription}
        </Typography>
        <Typography variant="caption" color="primary" fontWeight="bold">
          {course.lessonsCount} Lessons
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
        <Box>
          <Button size="small" variant="outlined" color="primary" sx={{ mr: 1 }}>
            View
          </Button>
          <IconButton size="small" color="primary">
            <EditIcon size={18} />
          </IconButton>
        </Box>
        <IconButton size="small" color="error">
          <TrashIcon size={18} />
        </IconButton>
      </CardActions>
    </Card>
  );
}
