import { extendTheme,ThemeConfig } from "@chakra-ui/react"; //extendtheme-chakraUi,themeConfig-interface

const config:ThemeConfig={
    initialColorMode:'dark' //initialcolormode is a property of themeConfig
};

const theme= extendTheme({config});

export default theme;
