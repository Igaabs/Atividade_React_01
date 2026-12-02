function CartaoPerfil() {
  // Cada objeto do array é um projeto de arte
  const projetos = [
    {
      id: 1,
      imagem: "/imagens/Rosinha_Apocalipse.jpeg",
      link: "https://www.instagram.com/p/DWofHRNjRiz/?utm_source=ig_web_copy_link",
      descricao: "Rosa que sobreviveu ao apocalipse tentando ressignificar sua vida após ser a única sobrevivente e agora ela vive para si mesma sem se preocupar com a opinião alheia afinal só sobrou ela.",
    },
    {
      id: 2,
      imagem: "/imagens/Girassol_observador.jpeg",
      link: "https://www.instagram.com/p/DVl-KfakXkM/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      descricao: "Girassol tenta olhar disfarçadamente, mas acaba só olhando descaradamente.",
    },
    {
      id: 3,
      imagem: "/imagens/Essa_rosa.jpeg",
      link: "https://www.instagram.com/p/DU_EVD6Dbr9/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      descricao: "Essa rosa também te observa constantemente.",
    },
    {
      id: 4,
      imagem: "/imagens/Uma_flor_sem_cor.jpeg",
      link: "https://www.instagram.com/p/DVcTSz_jSSt/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      descricao: '"Uma flor sem cor, o sorriso amarela."',
    },
  ];

  return (
    <>
      <section id="sobre" className="container py-4">
        <h2>Sobre:</h2>
        <p>
          Oi! Me chamo Gabriel, tenho 17 anos e estudo no Colégio Técnico de
          Bom Jesus. Estou no terceiro ano do Ensino Médio e sou obcecado por
          arte, matemática, programação e tecnologia.
          <br />
          Foco em ilustração tradicional, com estética mixed media, combinando
          histórias curtas e técnicas diversas, como giz pastel, tinta guache
          e aquarela.
          <br />
          Participei de exposições artísticas como a Sexta Cultural no CTBJ e
          o Jeling na UESPI.
        </p>
      </section>

      <section id="projeto" className="container py-4">
        <h2>Projetos:</h2>
        <p>A seguir, estão alguns dos meus projetos artísticos favoritos:</p>

        <div className="alert alert-light" role="alert">
          Clique em uma imagem para ver o post original no Instagram.
        </div>

        <div className="row row-cols-1 row-cols-md-2 g-4 grade-projetos">
          {projetos.map((projeto) => (
            <div className="col" key={projeto.id}>
              <a href={projeto.link} className="obra d-block">
                <img
                  src={projeto.imagem}
                  className="img-fluid"
                  alt="Ao clicar na imagem, você será redirecionado para o post original no Instagram."
                />
                <p className="mt-2">{projeto.descricao}</p>
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default CartaoPerfil;