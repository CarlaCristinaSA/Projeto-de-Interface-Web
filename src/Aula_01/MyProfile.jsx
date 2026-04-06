//Componente responsável em mostrar os dados do meu perfil

const MyProfile = () =>
    <>
        <table border={1}>
            <tr>
                <td>Dado</td>
                <td>Resultado</td>
            </tr>
            <tr>
                <td>
                    Nome:
                </td>
                <td>
                    Carla
                </td>
            </tr>

            <tr>
                <td>
                    Curso:
                </td>
                <td>
                    Engenharia de Software
                </td>
            </tr>

            <tr>
                <td>
                    Cidade:
                </td>
                <td>
                    Quixada
                </td>
            </tr>

            <tr>
                <td>
                    Foto:
                </td>

                <td>
                    <img></img>
                </td>
            </tr>
        </table>
    </>

export default MyProfile