import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

const DashboardCard = ({
  heading,
  description,
  buttonText,
  onClick,
}: {
  heading: string;
  description: string;
  buttonText: string;
  onClick: () => void;
}) => {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold mb-2">{heading}</h3>
      <p className="text-muted-foreground mb-4">{description}</p>
      <Button onClick={onClick}>{buttonText}</Button>
    </Card>
  );
};

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          heading="Recent projects"
          description="3 active projects"
          buttonText="View all"
          onClick={() => navigate("/projects")}
        />
        <DashboardCard
          heading="Templates"
          description="0 available templates"
          buttonText="Browse"
          onClick={() => navigate("/templates")}
        />
        <DashboardCard
          heading="Components"
          description="8 custom components"
          buttonText="Manage"
          onClick={() => navigate("/components")}
        />
        <DashboardCard
          heading="Quick start"
          description="Create a new project"
          buttonText="New project"
          onClick={() => navigate("/builder/new")}
        />
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-6">Recent Templates</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">Templates</div>

      <div className="text-center mt-6">
        <Button variant="outline" onClick={() => navigate("/templates")} className="mx-auto">
          View All Templates
        </Button>
      </div>
    </div>
  );
}
