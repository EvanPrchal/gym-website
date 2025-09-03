import type { Class } from "./Classes";

type TrainerProps = {
  name: string;
  specialty: string;
  classes: string[];
};
const Trainer: React.FC<TrainerProps> = ({ name, specialty }) => {
  return (
    <div className="text-white">
      <section className="flex flex-col">
        <img src="/external/images/fillerimg.png" className=""></img>
        <h1>Trainer: {name}</h1>
        <h1>Specializes in: {specialty}</h1>
      </section>
    </div>
  );
};

export default Trainer;
