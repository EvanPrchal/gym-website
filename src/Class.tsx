type ClassProps = {
  name: string;
  date: string;
  duration: number;
  trainer: string;
};
const Class: React.FC<ClassProps> = ({ name, date, duration, trainer }) => {
  return (
    <div className="text-white">
      <h1>{name}</h1>
      <h1>Start Date: {date}</h1>
      <h1>Course Duration: {duration}</h1>
      <h1>Course Trainer: {trainer}</h1>
    </div>
  );
};

export default Class;
