import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center text-text-primary">
      <span className="font-heading text-9xl text-secondary">404</span>

      <h1 className="font-heading text-4xl">Oops! Page not found</h1>

      <p className="max-w-md">
        We can't seem to find the page you're looking for.
      </p>

      <Button
        component={Link}
        to="/"
        variant="contained"
        color="primary"
        startIcon={<ArrowBackIcon />}
      >
        Back to homepage
      </Button>
    </main>
  );
}
