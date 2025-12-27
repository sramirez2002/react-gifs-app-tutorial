import { useState } from "react";

import { GifList } from "./gifs/components/GifList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { CustomeHeader } from "./shared/components/CustomeHeader";
import { SearchBar } from "./shared/components/SearchBar";
import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query.action";
import type { Gif } from "./gifs/interfaces/gif.interface";

export const GifsApp = () => {

  const [gifs, setGifs] = useState<Gif[]>([])

  const [previousTerms, setPreviousTerms] = useState<string[]>([]);  

  const handeleTermClicked = (term: string ) =>{
    console.log({term});
  };

  const handleSearch = async (query: string = '') =>{
    query = query.trim().toLowerCase();
  
    
    if ( query.length == 0) return;



  
    if (previousTerms.includes(query)) return ;

    // 4.Actualizar previousTerms agregando el nuevo término al inicio y limitando a 8 elementos máximo, es decir no puede ser un arreglo de más de 8.
    
    setPreviousTerms([query, ...previousTerms].splice(0,8));

    const gifs = await getGifsByQuery(query);
    
    setGifs(gifs);
  };


  return (
    <>
        {/*Header*/}
        <CustomeHeader title = "Buscador de Gifs" description="descubre y comparte el gif perfecto"/>

        {/* search */}
        <SearchBar 
          placeholder="Busca lo que quieras"
          onQuery= {handleSearch}
        />

        {/* Búsquedas previas */}

        <PreviousSearches searches={previousTerms} onLabelClicked={handeleTermClicked}/>

        {/* Gifs */}
        <GifList gifs={gifs}/>
    </>
  )
  
};
