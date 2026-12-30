// Le parent doit fournir un nom sous forme de chaîne de caractères.
interface GreetingProps {
  name: string;
}

// On type l'objet des props avant d'en extraire la propriété name.
const Greeting = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
