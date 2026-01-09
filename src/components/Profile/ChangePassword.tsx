import {useState} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {useChangePasswordMutation, useFetchUserQuery} from "../../features/api/accountApi.ts";
import {createToken} from "../../utils/constants.ts";
import {setToken} from "../../features/token/tokenSlice.ts";

interface ChangePasswordProps {
    close: () => void;
}

const ChangePassword = ({close}: ChangePasswordProps) => {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [changePassword] = useChangePasswordMutation();
    const token = useAppSelector(state => state.token);
    const {data: userData} = useFetchUserQuery(token);
    const dispatch = useAppDispatch();

    const handleClickSave = async () => {
        if (newPassword === confirmPassword) {
            const token = createToken(userData!.login, oldPassword);
            try {
                const {error} = await changePassword({newPassword, token})
                if (error) {
                    console.log('password update error', error);
                } else {
                    dispatch(setToken(createToken(userData!.login, newPassword)));
                }
            } catch (e) {
                console.log('unknown error', e);
            }
            close();
        } else {
            alert('Password do not match!');
        }
    }
    const handleClickClear = () => {
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
    }

    return (
        <>
            <label>Old password:
                <input
                    type="password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}/>
            </label>
            <label>New password:
                <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}/>
            </label>
            <label>Confirm password:
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}/>
            </label>

            <button onClick={handleClickSave}>Save and Close</button>
            <button onClick={close}>Close without Save</button>
            <button onClick={handleClickClear}>Clear</button>
        </>
    )
}

export default ChangePassword;