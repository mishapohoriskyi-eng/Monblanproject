import itemPhoto from '../assets/images/item-img1.jpg';
import itemPhoto1 from '../assets/images/item-img2.jpg';
import itemPhoto2 from '../assets/images/item-img3.jpg';
import itemPhoto3 from '../assets/images/item-img4.jpg';
import itemPhoto4 from '../assets/images/item-img5.jpg';
import itemPhoto5 from '../assets/images/item-img6.jpg';
import itemPhoto6 from '../assets/images/item-img7.jpg';
import itemPhoto7 from '../assets/images/item-img8.jpg';

export interface GridItem {
    id: number;
    title: string;
    date: string;
    likes: number;
    comments: number;
    dateLikes: number;
    dateComments: number;
    uploadTitle: string;
    uploadDate: string;
    image: string;
}

export const gridData: GridItem[] = [
    {
        id: 1,
        title: "Today",
        date: "9-08-2016",
        likes: 128,
        comments: 31,
        dateLikes: 67,
        dateComments: 22,
        uploadTitle: "Image upload",
        uploadDate: "11-04-2016",
        image: itemPhoto,
    },
    {
        id: 2,
        title: "Today",
        date: "9-08-2016",
        likes: 128,
        comments: 31,
        dateLikes: 67,
        dateComments: 22,
        uploadTitle: "Image upload",
        uploadDate: "11-04-2016",
        image: itemPhoto1,
    },
    {
        id: 3,
        title: "Yesterday",
        date: "8-08-2016",
        likes: 95,
        comments: 18,
        dateLikes: 45,
        dateComments: 15,
        uploadTitle: "Image upload",
        uploadDate: "10-04-2016",
        image: itemPhoto2,
    },
    {
        id: 4,
        title: "Yesterday",
        date: "8-08-2016",
        likes: 95,
        comments: 18,
        dateLikes: 45,
        dateComments: 15,
        uploadTitle: "Image upload",
        uploadDate: "10-04-2016",
        image: itemPhoto3,
    },
    {
        id: 5,
        title: "Yesterday",
        date: "8-08-2016",
        likes: 95,
        comments: 18,
        dateLikes: 45,
        dateComments: 15,
        uploadTitle: "Image upload",
        uploadDate: "10-04-2016",
        image: itemPhoto4,
    },
    {
        id: 6,
        title: "Yesterday",
        date: "8-08-2016",
        likes: 95,
        comments: 18,
        dateLikes: 45,
        dateComments: 15,
        uploadTitle: "Image upload",
        uploadDate: "10-04-2016",
        image: itemPhoto5,
    },
    {
        id: 7,
        title: "Yesterday",
        date: "8-08-2016",
        likes: 95,
        comments: 18,
        dateLikes: 45,
        dateComments: 15,
        uploadTitle: "Image upload",
        uploadDate: "10-04-2016",
        image: itemPhoto6,
    },
    {
        id: 8,
        title: "Yesterday",
        date: "8-08-2016",
        likes: 95,
        comments: 18,
        dateLikes: 45,
        dateComments: 15,
        uploadTitle: "Image upload",
        uploadDate: "10-04-2016",
        image: itemPhoto7,
    },
];