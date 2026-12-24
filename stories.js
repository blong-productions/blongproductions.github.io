const stories = {
  station: {
    es: {
      title: "El tren de las seis",
      mode: "Un corto animado sin diálogos, contado en tres planos.",
      step: "Plano",
      lines: [
        "En el banco del andén, un gato negro tiene una pata sobre un boleto doblado. Llega el tren de las seis.",
        "Bajan dos botas de lluvia, un par de zapatos de charol, unas sandalias. La cola del gato sigue quieta.",
        "Unas zapatillas rojas se detienen frente al banco. El gato suelta el boleto y se enrosca en esos tobillos."
      ],
      next: "Siguiente plano",
      restart: "Volver al primer plano"
    },
    en: {
      title: "The Six O’Clock Train",
      mode: "An animated short told in three shots, without a word of dialogue.",
      step: "Shot",
      lines: [
        "On a station bench, a black cat rests one paw on a folded ticket. The six o’clock train pulls in.",
        "Out step a pair of rain boots, two shiny dress shoes, a pair of sandals. The cat’s tail stays perfectly still.",
        "A pair of red sneakers stops by the bench. The cat lets go of the ticket and winds itself around those ankles."
      ],
      next: "Next shot",
      restart: "Back to the first shot"
    }
  },
  tower: {
    es: {
      title: "Tres destellos",
      mode: "Un relato ilustrado para ver y escuchar por capítulos en YouTube.",
      step: "Episodio",
      lines: [
        "Mi hermano y yo inventamos un código con linternas. Tres destellos querían decir «¿Seguís ahí?».",
        "Hace siete años que su nave se perdió entre las nubes. Anoche, el faro de la ciudad flotante parpadeó tres veces.",
        "Corrí a la terraza y tapé el farol con mi bufanda. Dejé pasar dos destellos cortos. «Acá estoy»."
      ],
      next: "Siguiente episodio",
      restart: "Volver al inicio"
    },
    en: {
      title: "Three Flashes",
      mode: "An illustrated story to watch and listen to, one episode at a time on YouTube.",
      step: "Episode",
      lines: [
        "My brother and I made up a code with our flashlights. Three flashes meant ‘Are you still there?’",
        "His ship vanished in the clouds seven years ago. Last night, the beacon of the floating city blinked three times.",
        "I ran up to the roof and covered the lamp with my scarf. I let two short flashes through. ‘I’m here.’"
      ],
      next: "Next episode",
      restart: "Back to the start"
    }
  },
  rain: {
    es: {
      title: "La otra Vera",
      mode: "Una novela gráfica para leer a tu ritmo, viñeta por viñeta.",
      step: "Viñeta",
      lines: [
        "Llueve a cántaros. En un charco del puente, el reflejo de Vera lleva el paraguas cerrado.",
        "Vera toca el agua con la punta del zapato. La otra le hace señas de que se agache.",
        "Vera se agacha. Una flecha atraviesa la tela roja del paraguas. En el charco, la otra Vera ya corre."
      ],
      next: "Siguiente viñeta",
      restart: "Volver a leer"
    },
    en: {
      title: "The Other Vera",
      mode: "A graphic novel to read at your own pace, panel by panel.",
      step: "Panel",
      lines: [
        "Rain lashes the bridge. In a puddle at Vera’s feet, her reflection carries a closed umbrella.",
        "Vera touches the water with the toe of her shoe. The other Vera motions for her to duck.",
        "Vera ducks. An arrow tears through the red silk of her umbrella. In the puddle, the other Vera is already running."
      ],
      next: "Next panel",
      restart: "Read again"
    }
  },
  forest: {
    es: {
      title: "La última chispa",
      mode: "Una novela visual donde jugás como guardabosques y tu decisión cambia el final.",
      step: "Tu decisión",
      lines: [
        "El zorro baja el hocico hasta tu farol. «Con la última chispa podés iluminar tu aldea o despertar el bosque».",
        "Soplás la chispa en el primer fogón. Ventana por ventana, la aldea se enciende. Alguien pone la pava.",
        "Enterrás la chispa entre las raíces. Miles de luciérnagas abren los ojos y te escoltan hasta casa."
      ],
      choices: ["Iluminar la aldea", "Despertar el bosque"],
      next: "Continuar",
      restart: "Elegir de nuevo"
    },
    en: {
      title: "The Last Spark",
      mode: "A visual novel where you play a forest ranger and your choice changes the ending.",
      step: "Your choice",
      lines: [
        "The fox lowers its nose to your lantern. ‘With the last spark, you can light your village or wake the forest.’",
        "You blow the spark into the first hearth. Window by window, the village lights up. Someone puts the kettle on.",
        "You bury the spark among the roots. Thousands of fireflies open their eyes and see you safely home."
      ],
      choices: ["Light the village", "Wake the forest"],
      next: "Continue",
      restart: "Choose again"
    }
  }
};
