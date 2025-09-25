import { src, dest, watch, series } from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
import terser from 'gulp-terser';

const sass = gulpSass(dartSass);

const paths = {
  scss: 'src/scss/**/*.scss',
  js: 'src/js/**/*.js'
};

// Compila SCSS
export function css() {
  console.log('🧵 Compilando SCSS...');
  return src(paths.scss, { sourcemaps: true })
    .pipe(
      sass({
        outputStyle: 'compressed',
        includePaths: ['src/scss'] // <-- Aquí para que Sass resuelva rutas @use y @import
      }).on('error', sass.logError)
    )
    .pipe(dest('./public/build/css', { sourcemaps: '.' }));
}

// Minifica JS
export function js() {
  console.log('🛠️ Minificando JS...');
  return src(paths.js)
    .pipe(terser())
    .pipe(dest('./public/build/js'));
}

// Modo Watch
export function dev() {
  console.log('👀 Modo watch activo. Escuchando cambios...');
  watch(paths.scss, css);
  watch(paths.js, js);
}

// Ejecución por defecto
export default series(js, css, dev);
