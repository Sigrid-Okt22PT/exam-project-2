import { Button, TextField, Rating } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import PersonIcon from "@mui/icons-material/Person";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-text-primary p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="flex items-center justify-between border-b pb-4">
          <h1 className="text-3xl uppercase">Holidaze</h1>
          <PersonIcon fontSize="large" />
        </header>

        <section className="space-y-4">
          <h2 className="text-2xl">Technical setup test</h2>
          <p>Testing Material UI, Tailwind CSS and custom typography.</p>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-primary h-24" />
            <div className="bg-secondary h-24" />
            <div className="bg-success h-24" />
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <TextField label="Location" variant="standard" />
          <TextField label="Guests" type="number" variant="standard" />
          <DatePicker label="Start date" />
          <DatePicker label="End date" />
        </section>

        <div className="flex flex-wrap gap-4">
          <Button variant="contained" color="primary">
            Primary
          </Button>
          <Button variant="contained" color="secondary">
            Secondary
          </Button>
          <Button variant="contained" color="success">
            Success
          </Button>
        </div>

        <Rating value={3.5} precision={0.5} readOnly />
      </div>
    </main>
  );
}
