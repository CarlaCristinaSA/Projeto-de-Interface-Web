//criar um profile de um professor com:
// -nome ()
// -imagem (file)
// -descrição (description)
// -titulação (title)



import "./TeacherProfile.css";

function selectTeacher(teacher) {
    if (teacher) return { borderColor: "red" };
    return {};
}

const TeacherProfile = ({ name, imgSrc, description, titulo}) => (

    <div className="teacher-card">
    <div className="teacher-title">
        
    <h2>{name}</h2>
    <h3>{titulo}</h3>
    </div>
    <div className="teacher-photo">
    <img
        src={imgSrc}
        alt={`Este é o professor ${name}`}
    />
    </div>
    <div className="teacher-description">
    <p>
        {description}
    </p>
    </div>
</div>
);

export default TeacherProfile;