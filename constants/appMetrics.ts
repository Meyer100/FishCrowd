const appMetrics = {
    mapScreen: {
        circularButtonDimension: 45,
        get circularButtonDimensionBorderRadius() {
            return this.circularButtonDimension / 2;
        },        
        absolutePositionHorizontal: 15, 
        iconSize: 30,
        horizontalMargin: 20,
    },
    userScreen: {
        horizontalMargin: 20,
    },
    onboarding: {
        title: 40,
        horizontalMargin: 50,
    },
}

export default appMetrics;