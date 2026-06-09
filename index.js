require('@babel/register')({
  presets: [
    ['@babel/preset-react', {
      pragma: 'Html.createElement',
      pragmaFrag: 'Html.Fragment',
    }],
  ],
  extensions: ['.js', '.jsx'],
})

require('./src/app')
