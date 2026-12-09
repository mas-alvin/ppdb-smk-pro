import { useEffect, useRef } from 'react';
import { usePage } from '@inertiajs/react';
import { toast } from 'react-toastify';

export default function FlashToastListener() {
    const { flash } = usePage().props;
    const lastToastId = useRef(null);

    useEffect(() => {
        if (!flash || !flash.id || flash.id === lastToastId.current) {
            return;
        }
        lastToastId.current = flash.id;

        if (flash.success) {
            toast.success(flash.success);
        }
        if (flash.error) {
            toast.error(flash.error);
        }
        if (flash.warning) {
            toast.warning(flash.warning);
        }
        if (flash.info) {
            toast.info(flash.info);
        }
    }, [flash]);

    return null;
}
