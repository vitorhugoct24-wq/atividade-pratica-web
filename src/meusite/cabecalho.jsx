function Cabecalho() {
  const aluno = 'Vítor Hugo de Oliveira Fonseca';
  const colegio = 'Colégio Técnico de Bom Jesus - PI';
  const sonho = 'Passar no curso de Desenvolvimento Web';
  const realizador = 'Incrível Prof. Clécio Francisco Vieira de Sousa';

  return (
    <header>
<hr/>
<br></br>

      <h1>{colegio}</h1>
      <h2>Aluno: {aluno}</h2>
      <h2>Sonho: <b>{sonho}</b></h2>
      <h2>Realizador: <b>{realizador}</b></h2>
   <hr/>
    </header>
  );
}

export default Cabecalho;