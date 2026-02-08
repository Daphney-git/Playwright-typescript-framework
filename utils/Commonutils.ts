import cryptoJs from "crypto-js";

export default class CommonUtils
{
    private secretKey:string;
    /**
     * initializes the secret key from environment variable or throws an error if not defined
     */
    constructor()
    {
        this.secretKey=process.env.SECRET_KEY ? process.env.SECRET_KEY : "";
        if(process.env.SECRET_KEY)
        {
            this.secretKey=process.env.SECRET_KEY;
        }
        else
        {
            throw new Error("Secret key is not defined in environment variables");
        }
    }
    /**
     * 
     * @param data provides encryptedData from string
     * @returns 
     */
  public encryptData(data:string)
  {
   const encryptedData = cryptoJs.AES.encrypt(data,this.secretKey).toString();
   console.log("Encrypted data: "+encryptedData);
   return encryptedData;
  }
/**
 * provides decrypted data from encrypted string
 * @param encryptData 
 * @returns 
 */
  public decryptData(encryptData:string)
  {
    const decryptedData=cryptoJs.AES.decrypt(encryptData,this.secretKey).toString(cryptoJs.enc.Utf8);
    console.log("Decrypted data: "+decryptedData);
    return decryptedData;
  }
}