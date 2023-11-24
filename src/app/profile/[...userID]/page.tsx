"use client";
import IsAuthenticated from '@/components/IsAuthenticated/IsAuthenticated';
import { useAppSelector } from '@/hooks';
import { redirect } from 'next/navigation';

function RenderUrl(props: { userID: string[] }) {
    // const {userID}=props;
    console.log('props: ', props);
    const user=useAppSelector(state=>state.auth.userId);
    // if (userID.length>1) {
    //     return redirect(`/profile/${props.userID[0]}`);
    // }
    return redirect(`/profile/${user}`);
}
export default IsAuthenticated(RenderUrl);