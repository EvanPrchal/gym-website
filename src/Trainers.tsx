import { useEffect, useState } from "react";

import Trainer from "./Trainer";

type Trainer = {
  name: string;
  specialty: string;
  classes: string[];
};

const Trainers = () => {
  const [trainers, setTrainers] = useState<Trainer[]>([]);

  useEffect(() => {
    const url: string = "https://workinoutmybackend-production.up.railway.app/trainers";

    const fetchClasses = async () => {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Failed to fetch questions, got status code ${response.status}`);
        }

        const data: Trainer[] = await response.json();
        setTrainers(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchClasses();
  }, []);

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-header">Meet our Trainers!</h1>
      <div className="grid grid-cols-3 p-[2%]">
        {trainers.map((trainer, i) => (
          <Trainer key={i} {...trainer} />
        ))}
      </div>
    </div>
  );
};
export default Trainers;
