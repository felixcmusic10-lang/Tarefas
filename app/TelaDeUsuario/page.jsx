import Button from "../Componnets/Button";
import Navegacao from "../Componnets/Nav";
//Crinado a função que ira ter como retorno o HTML(o visual do site)
export default function TelaDeUsuario() {

    //Dentro do return eu coloco as TAGS HTML
    return(

        <>
        <Navegacao></Navegacao>
        <div className="w-100 h-100 bg-pink-700 rounded-md m-30 p-10 flex flex-col gap-8 items-center">
            <img src="" alt="imagem ainda não escoliha" />
            <h1>Coloque seu nome</h1>
            <p>Descrição biografica</p>
            <Button></Button>

        </div>
        </>

    )
    
}