import { useState } from "react"
import { useStoreExamToRoom } from "../-mutation"
import { LogIn, MoveLeft } from "lucide-react"



export const TokenView = ({
    setTokenViewShow
}: {
    setTokenViewShow: () => void
}) => {
    const [tokenSubmission, setTokenSubmission] = useState({
        token: ''
    })

    const onSubmission = () => { }

    const { mutate, isError, error } = useStoreExamToRoom(onSubmission)

    return (
        <div className="space-y-6">
            <div className="flex justify-center items-center mb-4">
                <div
                    className={`m-2 w-100
                rounded
                overflow-hidden shadow-lg rounded-lg shadow p-4 bg-gray-200`}>
                    {
                        isError && <div className="flex justify-center">
                            <span className="text-red-500 text-center">{(error as any)?.response?.data.message}</span>
                        </div>
                    }
                    <div>
                        <label className="block text-sm font-medium mb-1">Token</label>
                        <input
                            type="text"
                            value={tokenSubmission?.token}
                            onChange={(e) => setTokenSubmission({ token: e.target.value })}
                            className="w-full border rounded px-3 py-2 bg-white"
                            placeholder="Masukan Token"
                        />
                    </div>
                    <button
                        disabled={tokenSubmission?.token === ""}
                        onClick={() => mutate(tokenSubmission)}
                        className={`w-full ${tokenSubmission?.token === "" ?
                            "bg-grey-800" :
                            "bg-purple-500"} py-2 my-3 rounded flex justify-center`}>
                        <LogIn size={20} color="white" />
                        <span className="ml-3 text-white">Masuk</span>
                    </button>
                    <button
                        onClick={() => setTokenViewShow()}
                        className={`w-full bg-blue-500 py-2 my-3 rounded flex justify-center`}>
                        <MoveLeft color="white" /> <span className="ml-3 text-white">kembali</span>
                    </button>
                </div>
            </div>
        </div>
    )
}