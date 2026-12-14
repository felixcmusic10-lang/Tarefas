//Crie um componente nav e export ele para as duas telas que temos atualmente
//TAGs: Nav, ul, li, button

export default function Navegacao() {


    return( 
        
        <nav className="bg-slate-200 w-full rouded-t-lg flex justify-center gap-20"> 
            <ul className="flex gap-20">
                <li className="text-green-500">Produtos</li>
                <li className="text-green-500">Usuario</li>
                <li className="text-green-500">Fale Conosco</li>
            </ul>
            <button>Login</button>
        </nav>

    )
    
}