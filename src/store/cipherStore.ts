import {create} from "zustand";
import axiosApi from "../api/axiosApi";

interface CipherState {
    password: string;
    decoded: string;
    encoded: string;
    loading: boolean;
    setPassword: (password: string) => void;
    setDecoded: (message: string) => void;
    setEncoded: (message: string) => void;
    encode: () => Promise<void>;
    decode: () => Promise<void>;
}

export const useCipherStore = create<CipherState>((set, get) => ({
    password: "",
    decoded: "",
    encoded: "",
    loading: false,


    setPassword: (password) => {
        set({
            password,
        });
    },

    setDecoded: (message) => {
        set({
            decoded: message,
        });
    },

    setEncoded: (message) => {
        set({
            encoded: message,
        });
    },

    encode: async () => {

        const { password, decoded } = get();

        if (!password.trim()) {
            return;
        }

        set({
            loading: true,
        });

        try {
            const response = await axiosApi.post("/encode", {
                password,
                message: decoded,
            });

            set({
                encoded: response.data.encoded,
            });
        } finally {
            set({
                loading: false,
            });
        }
    },

    decode: async () => {

        const { password, encoded } = get();

        if (!password.trim()) {
            return;
        }

        set({
            loading: true,
        });

        try {
            const response = await axiosApi.post("/decode", {
                password,
                message: encoded,
            });

            set({
                decoded: response.data.decoded,
            });
        } finally {
            set({
                loading: false,
            });
        }
    },
}));