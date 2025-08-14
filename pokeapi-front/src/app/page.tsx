'use client'
import Image from "next/image";
import styles from "./page.module.css";
import { useEffect } from "react";


const axios = require('axios');

export default function Home() {

  useEffect(() => {
    getPokemons();
  }, []);

  async function getPokemons() {
    try {
      const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=100&offset=0');
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  }
  

  return (
    <div className={styles.page}>
      <div>
      <h1>PokeAPI</h1>
      </div>

    </div>
  );
}
