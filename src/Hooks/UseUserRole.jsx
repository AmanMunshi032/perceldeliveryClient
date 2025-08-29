import { useQuery } from '@tanstack/react-query';
import UseAuth from './useAuth';
import UseAxiousSecure from './UseAxiousSecure';


const useUserRole = () => {
    const { user, loading: authLoading } = UseAuth();
    const axiosSecure = UseAxiousSecure();

    const {
        data: role = 'user',
        isLoading: roleLoading,
        refetch,
    } = useQuery({
        queryKey: ['userRole', user?.email],
        enabled: !authLoading && !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/users/${user.email}/role`);
            return res.data.role;
        },
    });

    return { role, roleLoading: authLoading || roleLoading, refetch };
};

export default useUserRole;