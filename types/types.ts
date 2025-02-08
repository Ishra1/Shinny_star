

export interface Foods {
    _id: string;
    type: "food";
    name:string;
    price:number;
    tags:string;
    image? : {
        asset : {
            _ref:string;
            _type:"image";

        }
    };

}