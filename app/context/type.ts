type User = {
    id: string;
    email: string;
    name? : string;
}

type TModal = {
    title : string;
    content : string;
    severity : 'success' | 'error' | 'warning'
}

interface AppContextProps {
    user : User  | null;
    token : string | null;
    login : (email : string, password : string) => Promise <void>;
    logout : () => void;
    signup? : (email : string , password : string , name? : string) => Promise<void>;

    modal? : TModal;
    showModal? : (modalData : TModal) => void;
    hideModal? : () => void;
    onClickAction? : () => void;
}

