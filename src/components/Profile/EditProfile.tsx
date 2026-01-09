import {useState} from "react";
import {useAppSelector} from "../../app/hooks.ts";
import {useFetchUserQuery, useUpdateUserMutation} from "../../features/api/accountApi.ts";

interface EditProfileProps {
    close: () => void;
}

const EditProfile = ({close}: EditProfileProps) => {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [updateUser] = useUpdateUserMutation();
    const token = useAppSelector(state => state.token);
    const {data: userData} = useFetchUserQuery(token);

    const handleClickSave = async () => {

        try {
            const {error} = await updateUser({user: {firstName, lastName}, token, login: userData!.login})
            if (error) {
                console.log('update error', error);
            }
        } catch (e) {
            console.log('unknown error', e);
        }
        close();
    }

    const handleClickClear = () => {
        setFirstName('');
        setLastName('');
    }

    return (
        <>
            <label>First name:
                <input
                    type={'text'}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}/>
            </label>
            <label>Last name:
                <input
                    type={'text'}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}/>
            </label>

            <button onClick={handleClickSave}>Save and Close</button>
            <button onClick={close}>Close without Save</button>
            <button onClick={handleClickClear}>Clear</button>
        </>
    )
}

export default EditProfile;