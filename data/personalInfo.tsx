import getAge from '@/lib/getAge';

type personalInfo = {
    name: string;
    age: number;
    role: string;
    location: string;
    description: string;
};

const personalInfo: personalInfo = {
    name: 'Dhananjay',
    age: getAge('2006-12-18'), //yyyy-mm-dd
    role: 'Full Stack Developer',
    location: 'Maharashtra, India',
    description: 'sophomore @iiitn cse',
};

export default personalInfo;
