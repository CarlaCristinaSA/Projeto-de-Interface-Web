import TeacherProfile from "./TeacherProfile";

const TeacherProfileList = () => {

    const teacherDataBase = [
        {name:"Rainara Maia", titulo:"Doutor", description:"Professora adjunta da Universidade Federal do Ceará (UFC) – Campus Quixadá. Possui doutorado e mestrado pelo programa de Mestrado e Doutorado em Ciência da Computação (MDCC) da Universidade Federal do Ceará. Possui graduação em Sistemas de Informação pela mesma universidade. Seus interesses de pesquisa são nas áreas de Engenharia de Software, com ênfase em Requisitos Não-Funcionais e Medição de Software, e Interação Humano-Computador, ambas as áreas voltadas para aplicações no ambiente da Computação Ubíqua e Internet das Coisas.", imgSrc:"https://www.quixada.ufc.br/wp-content/uploads/2016/12/rainara-277x300.jpg"},
        {name:"Jefferson Carvalho", titulo:"Doutor", description:"Possui graduação em Informática pela Universidade de Fortaleza (2005) , mestrado em Ciência da Computação pela Universidade Federal do Ceará (2008) e doutorado em Ciência da Computação pela Universidade Federal do Ceará (2016). Atualmente é professor adjunto da Universidade Federal do Ceará, no Campus de Quixadá. Tem experiência na área de Ciência da Computação, com ênfase em Computação de Alto Desempenho, Sistemas Distribuídos e Programação de Componentes.", imgSrc:"https://www.quixada.ufc.br/wp-content/uploads/2015/05/Jefferson-de-Carvalho-Silva1.png"},
        {name:"Francisco Erivelton Fernandes de Aragão", titulo: "Doutor", description:"Possui graduação em Estatística pela Universidade Federal do Ceará (1986) e mestrado em Ciências da Computação pela Universidade Federal do Ceará (2002). Atualmente é professor titular da Universidade Federal do Ceará. Tem experiência na área de Ciência da Computação, com ênfase em Teoria da Computação", imgSrc:"https://www.quixada.ufc.br/wp-content/uploads/2015/05/Aragão.png"},
        {name:"Rainara Maia", titulo:"Doutor", description:"Professora adjunta da Universidade Federal do Ceará (UFC) – Campus Quixadá. Possui doutorado e mestrado pelo programa de Mestrado e Doutorado em Ciência da Computação (MDCC) da Universidade Federal do Ceará. Possui graduação em Sistemas de Informação pela mesma universidade. Seus interesses de pesquisa são nas áreas de Engenharia de Software, com ênfase em Requisitos Não-Funcionais e Medição de Software, e Interação Humano-Computador, ambas as áreas voltadas para aplicações no ambiente da Computação Ubíqua e Internet das Coisas.", imgSrc:"https://www.quixada.ufc.br/wp-content/uploads/2016/12/rainara-277x300.jpg"},
        {name:"Jefferson Carvalho", titulo:"Doutor", description:"Possui graduação em Informática pela Universidade de Fortaleza (2005) , mestrado em Ciência da Computação pela Universidade Federal do Ceará (2008) e doutorado em Ciência da Computação pela Universidade Federal do Ceará (2016). Atualmente é professor adjunto da Universidade Federal do Ceará, no Campus de Quixadá. Tem experiência na área de Ciência da Computação, com ênfase em Computação de Alto Desempenho, Sistemas Distribuídos e Programação de Componentes.", imgSrc:"https://www.quixada.ufc.br/wp-content/uploads/2015/05/Jefferson-de-Carvalho-Silva1.png"},
        {name:"Francisco Erivelton Fernandes de Aragão", titulo: "Doutor", description:"Possui graduação em Estatística pela Universidade Federal do Ceará (1986) e mestrado em Ciências da Computação pela Universidade Federal do Ceará (2002). Atualmente é professor titular da Universidade Federal do Ceará. Tem experiência na área de Ciência da Computação, com ênfase em Teoria da Computação", imgSrc:"https://www.quixada.ufc.br/wp-content/uploads/2015/05/Aragão.png"}
    ];

    return (
        <div style={{display:"flex", gap:"15px", flexWrap:"wrap"}}>
            {
                teacherDataBase.map(
                    ({name, imgSrc, description, titulo}, index) => <TeacherProfile 
                                    key={`${name}-${index}`}
                                    name={name}
                                    imgSrc={imgSrc}
                                    description={description}
                                    titulo={titulo}
                                />
                )
            }
        </div>
    )
}

export default TeacherProfileList;