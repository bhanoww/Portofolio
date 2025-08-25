import { faHandFist, faBasketball, faCircleCheck} from '@fortawesome/free-solid-svg-icons'
import { faFigma } from '@fortawesome/free-brands-svg-icons'

import WebDev from '@/public/image/webdev.jpg'
import UIUX from '@/public/image/uiux.jpg'
import AI from '@/public/image/ai.jpg'

import { StaticImageData } from 'next/image';

export interface ServicePost {
    id: number;
    title: string;
    fai: any;
    slug: string;
    date: string;
    img?: StaticImageData;
    excerpt: string;
    content: string;
}
export const servicePosts: ServicePost[] = [
    {
        id: 1,
        title: "Basketball",
        fai: faBasketball,
        slug: "basketball",
        date: "2025-01-22",
        img: WebDev,
        excerpt: "Juara 3 Basket Putra Tingkat Kabupaten.",
        content: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odio natus impedit rem illum enim sapiente nobis corrupti at nulla voluptatibus vitae veniam, soluta eum laboriosam totam harum doloribus fugiat necessitatibus repellendus autem obcaecati mollitia. Voluptas perferendis quo cumque, ipsa facilis culpa ipsam quae sapiente laborum rerum? Repellendus placeat dolorem natus.`
    },
    {
        id: 2,
        title: "Karate",
        fai: faHandFist,
        slug: "karate",
        date: "2025-01-22",
        img: UIUX,
        excerpt: "Juara 1 Provinsi Karate Kumite Kelas -55.",
        content: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odio natus impedit rem illum enim sapiente nobis corrupti at nulla voluptatibus vitae veniam, soluta eum laboriosam totam harum doloribus fugiat necessitatibus repellendus autem obcaecati mollitia. Voluptas perferendis quo cumque, ipsa facilis culpa ipsam quae sapiente laborum rerum? Repellendus placeat dolorem natus.`
    },
    {
        id: 3,
        title: "ragebaiter",
        fai: faCircleCheck,
        slug: "ragebaiter",
        date: "2025-01-22",
        img: AI,
        excerpt: "Membuat orang marah di game online.",
        content: `
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odio natus impedit rem illum enim sapiente nobis corrupti at nulla voluptatibus vitae veniam, soluta eum laboriosam totam harum doloribus fugiat necessitatibus repellendus autem obcaecati mollitia. Voluptas perferendis quo cumque, ipsa facilis culpa ipsam quae sapiente laborum rerum? Repellendus placeat dolorem natus.`
    },
] 