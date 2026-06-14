import beast1 from "@/assets/images/beast1.png";
import beast2 from "@/assets/images/beast2.png";
import beast3 from "@/assets/images/beast3.png";
import beast4 from "@/assets/images/beast4.png";
import beast5 from "@/assets/images/beast5.png";
import beast6 from "@/assets/images/beast6.png";

import ton1 from "@/assets/images/ton1.png";
import ton2 from "@/assets/images/ton2.png";
import ton3 from "@/assets/images/ton3.png";
import ton4 from "@/assets/images/ton4.png";
import ton5 from "@/assets/images/ton5.png";

import girl1 from "@/assets/images/girl1.png";
import girl2 from "@/assets/images/girl2.png";
import girl3 from "@/assets/images/girl3.png";
import girl4 from "@/assets/images/girl4.png";

import cat1 from "@/assets/images/cat1.png";
import cat2 from "@/assets/images/cat2.png";
import cat3 from "@/assets/images/cat3.png";
import cat4 from "@/assets/images/cat4.png";

interface ItemData {
  name: string;
  image: string;
}

type Item = {
  beast?: ItemData[];
  ton?: ItemData[];
  girl?: ItemData[];
  cat?: ItemData[];
};

const data: Item[] = [
  {
    girl: [
      {
        name: "Girl 1",
        image: girl1,
      },
      {
        name: "Girl 2",
        image: girl2,
      },
      {
        name: "Girl 1",
        image: girl3,
      },
      {
        name: "Girl 2",
        image: girl4,
      },
    ],
  },
  {
    beast: [
      {
        name: "TON 1",
        image: beast1,
      },
      {
        name: "TON 2",
        image: beast2,
      },
      {
        name: "TON 1",
        image: beast3,
      },
      {
        name: "TON 2",
        image: beast4,
      },
      {
        name: "TON 1",
        image: beast5,
      },
      {
        name: "TON 2",
        image: beast6,
      },
    ],
  },
  {
    ton: [
      {
        name: "TON 1",
        image: ton1,
      },
      {
        name: "TON 2",
        image: ton2,
      },
      {
        name: "TON 1",
        image: ton3,
      },
      {
        name: "TON 2",
        image: ton4,
      },
      {
        name: "TON 3",
        image: ton5,
      },
    ],
  },

  {
    cat: [
      {
        name: "Cat 1",
        image: cat1,
      },
      {
        name: "Cat 2",
        image: cat2,
      },
      {
        name: "Cat 1",
        image: cat3,
      },
      {
        name: "Cat 2",
        image: cat4,
      },
    ],
  },
];

export default data;
