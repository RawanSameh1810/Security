import CryptoJS from "crypto-js"
export const Encryption = async ({value , secretkey} = {}) => {
    return CryptoJS.AES.encrypt(JSON.stringify(value) , secretkey).toString()
}
export const Decryption = async ({cipher , secretkey} = {}) => {
    if (!cipher) return null;
    const decrypted = CryptoJS.AES.decrypt(cipher , secretkey).toString(CryptoJS.enc.Utf8)
    return  decrypted.replace(/^"|"$/g, ""); 
}