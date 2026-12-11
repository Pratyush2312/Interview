import { useEffect } from "react";
import { useAppSelector } from "../app/hooks";
import { socket } from "../lib/socket";

export const useSocket = () => {
    const { accessToken } = useAppSelector(state => state.auth);
    useEffect(() => {
        if (!accessToken) return;

        socket.auth = {
            token: accessToken,
        };

        socket.connect();

        return () => {
            socket.disconnect();
        };
    }, [accessToken]);

    return socket;
}