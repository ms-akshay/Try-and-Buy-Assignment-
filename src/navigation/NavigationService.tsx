import { createNavigationContainerRef,StackActions} from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

export function goBack() {
    return navigationRef?.goBack();
}

export function navigate(name: string, params?: Record<string, any>) {
    if (navigationRef.isReady()) {
        navigationRef.navigate(name, params);
    }
}


function push(routeName: string, params?: Record<string, any>) {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(StackActions.push(...args));
      }
}

function reset(routeName: string) {
    // throw new Error('Missing implementation of reset');
}

function getCurrentRoute() {
    // throw new Error('Missing implementation of getCurrentRoute');
}

const getRouteName = () => {
    return navigationRef.getCurrentRoute()?.name ?? '';
};

const NavigationService = {
    navigate,
    push,
    goBack,
    reset,
    getCurrentRoute,
    getRouteName,
};

export default NavigationService;