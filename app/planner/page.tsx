import { PlannerQuiz } from "@/components/PlannerQuiz";

interface PlannerPageProps {
  searchParams: {
    destination?: string;
    departureAirport?: string;
  };
}

export default function PlannerPage({ searchParams }: PlannerPageProps) {
  return (
    <PlannerQuiz
      initialDestination={searchParams.destination ?? ""}
      initialDepartureAirport={searchParams.departureAirport ?? ""}
    />
  );
}
