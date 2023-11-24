"use client";
import IsAuthenticated from '@/components/IsAuthenticated/IsAuthenticated';
import { useAppSelector } from '@/hooks';
import { redirect } from 'next/navigation';

function CurrentUserProfilePage() {
    const user=useAppSelector(state=>state.auth.userId);
    return redirect(`/profile/${user}`);
}
export default IsAuthenticated(CurrentUserProfilePage);