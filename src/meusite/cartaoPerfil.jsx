function CartaoPerfil() {
  const titulo = 'Nota de Esclarecimento';
  const destinatario = 'Prof. Clécio Francisco Vieira de Sousa';

  return (
    <>
      <h2>{titulo}</h2>
      <p>
        Venho por meio deste componente React apresentar minhas sinceras desculpas ao{' '}
        <b>{destinatario}</b> pela não entrega da atividade anterior com 30 questões de suma importância para o conhecimento.
      </p>
      <p>
        Reconheço a importância da prática para o meu aprendizado na disciplina de{' '}
        <b>Desenvolvimento Web</b> e reafirmo meu compromisso em manter as entregas em dia (a partir de hoje).
      </p>
      <button className="btn btn-primary">Aceitar desculpas</button>
    </>
  );
}

export default CartaoPerfil;