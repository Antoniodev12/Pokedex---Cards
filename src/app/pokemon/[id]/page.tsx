import styles from "./page.module.css";
import Image from "next/image";
type PokemonParams = {
    params:{
        id: string;

    }
}

type PokemonDetails ={
    id:number;
    name:string;
    ability:string;
    baseExperience:number;
    height:number;
    sprite:string;
    type:string
}




async function fetchPokemon(id: string): Promise<PokemonDetails>{
    const result = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, { next: {revalidate: 3600}});
    const jsonResult =  await result.json();

    return(
       {
            id: jsonResult.id,
            name: jsonResult.name,
            ability: jsonResult.abilities[0].ability.name,
            baseExperience: jsonResult.base_experience,
            height: jsonResult.height,
            sprite: jsonResult.sprites.other.dream_world.front_default,
            type:jsonResult.types[0].type.name,
       }
    )
}
export default async function Pokemon({params: {id}}: PokemonParams){
    const pokemon = await fetchPokemon(id);
    return(
        <main className={styles.main}>
            <h1>Pokemon</h1>
            <section className={styles.container}>{pokemon && (
                <>
                    <h2 className={styles.pokemonName}>{pokemon.name}</h2>
                    <div className={styles.pokemonDetail}>
                        <section className={styles.sectionDetails}>
                            <p className={styles.pokemonData}>Ability:{pokemon.ability}</p>
                            <p className={styles.pokemonData}>Base Exp:{pokemon.baseExperience}</p>
                            <p className={styles.pokemonData}>Height:{pokemon.height}</p>
                        </section>
                        <Image
                        
                            src={pokemon.sprite}
                            alt='Imagem do Pokemon'
                            width={250}
                            height={250}
                            className={styles.pokemonImage}
                        
                        />
                    </div>
                </>
            )}</section>
        </main>
    )
}