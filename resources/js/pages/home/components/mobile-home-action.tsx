import { router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import useAuth from '@/hooks/use-auth';
import useImport from '@/hooks/use-import';
import { Store, DatabaseIcon } from 'lucide-react';
import InstallAppButton from '@/components/shared/install-app-button';

export default function MobileHomeAction() {
    const { auth } = useAuth();
    const { tc,t } = useImport();

    const user = auth?.user;
    const role = user?.role?.slug;

    const dashboardUrl =
        role === 'admin'
            ? '/admin/website-settings'
            : ['doctor', 'nurse', 'receptionist'].includes(role ?? '')
                ? '/clinic/overview'
                : null;


    return (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-background p-4 shadow-lg md:hidden">
            {user ? (
                dashboardUrl ? (
                    <Button
                        className="w-full"
                        onClick={() => router.visit(dashboardUrl)}
                    >
                        <DatabaseIcon className="mr-2 h-4 w-4" />
                       {tc('continue-to-dashboard')}
                    </Button>
                ) : (
                    <Button
                        className="w-full"
                        variant="outline"
                        onClick={() => router.visit('/')}
                    >
                        <Store className="mr-2 h-4 w-4" />
                        {tc('welcome')}، {user.name}
                    </Button>
                )
            ) : (
                <div className='flex flex-col gap-2'>
                    <Button
                    className="w-full"
                    onClick={() => router.get('/login')}
                >
                    {t('auth.login')}
                </Button>
                <InstallAppButton variant='button' />
                </div>
            )}
        </div>
    );
}