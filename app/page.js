export default function Home() {
  return (
    <main>
      <ul>
        {['LETICIA', 'ALFACE', 'HINORI', 'AAAAA', 'YOKO'].map(nome => <li key={nome}>{nome}</li>)}
      </ul>
    </main>
  );
}
