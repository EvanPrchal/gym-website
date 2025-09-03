import { useEffect, useState } from "react";

import Class from "./Class";

export type Class = {
  name: string;
  date: string;
  duration: number;
  trainer: string;
  members: string[];
};

const Classes = () => {
  const [classes, setClasses] = useState<Class[]>([]);

  useEffect(() => {
    const url: string = "https://workinoutmybackend-production.up.railway.app/classes";

    const fetchClasses = async () => {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Failed to fetch questions, got status code ${response.status}`);
        }

        const data: Class[] = await response.json();
        setClasses(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchClasses();
  }, []);

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-header">Our Classes</h1>
      <div className="grid grid-cols-3 p-[2%]">
        {classes.map((klass, i) => (
          <Class key={i} {...klass} />
        ))}
      </div>
    </div>
  );
};
export default Classes;
