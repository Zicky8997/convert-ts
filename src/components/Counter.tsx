import { Component, type ReactNode } from 'react';

// Le compteur fonctionne sans propriété fournie par le parent.
type CounterProps = Record<string, never>;

interface CounterState {
  count: number;
}

// React utilise ces deux types pour vérifier les props et les mises à jour du state.
class Counter extends Component<CounterProps, CounterState> {
  state: CounterState = { count: 0 };

  // void indique que cette méthode ne renvoie aucune valeur.
  increment = (): void => {
    // Chaque clic utilise le dernier état, même si React regroupe les mises à jour.
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  render(): ReactNode {
    // La parenthèse sur la ligne du return évite un retour prématuré.
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
