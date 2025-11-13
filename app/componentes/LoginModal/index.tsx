import Button from "../Button";


interface LoginModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
            onClick={onClose}
        >
            <div
                className="relative rounded-3xl bg-white px-20 pt-15 pb-8 shadow-lg w-100"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 cursor-pointer"
                >
                    <img src="/assests/close.png" className="h-5 w-5"/>
                </button>
                <h1 className="mb-4 text-3xl font-bold text-center">Bem-vindo!</h1>
                <div>
                    <label className="block text-xs font-medium text-gray-700 pt-4">E-mail</label>
                    <input type="text" className="mt-1 block w-full  border border-gray-300 p-2" />
                    <label className="mt-4 block text-xs font-medium text-gray-700">Senha</label>
                    <input type="password" className="mt-1 block w-full border border-gray-300 p-2" />
                </div>
                <a href="#" className="mt-2 block text-xs text-center mb-7 text-senha hover:underline"><p>Esqueci minha senha</p></a>
                <Button textBtn="Fazer login" link="#" variant="primary"/>
                <p className="text-xs text-center mb-2">Ou acesso com</p>
                <div className="flex justify-center gap-3">
                    <a href="#" className="bg-bgNetwork rounded-full w-14 h-9 flex justify-center items-center cursor-pointer">
                         <img className="h-5 w-5" src="/assests/facebook.png" />
                    </a>
                    <a href="#" className="bg-bgNetwork rounded-full w-14 h-9 flex justify-center items-center cursor-pointer">
                         <img className="h-6 w-5" src="/assests/apple.png" />
                    </a>
                   <a href="#" className="bg-bgNetwork rounded-full w-14 h-9 flex justify-center items-center cursor-pointer">
                         <img className="h-6 w-6" src="/assests/google.png" />
                    </a>   
                </div>
            </div>
        </div>
    );
}
