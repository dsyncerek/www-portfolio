const gulp = require('gulp');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const babel = require('gulp-babel');
const sass = require('gulp-sass');
const cleanCSS = require('gulp-clean-css');
const autoprefixer = require('gulp-autoprefixer');
const combinemq = require('gulp-combine-mq');
const image = require('gulp-image');
const addsrc = require('gulp-add-src');
const sourcemaps = require('gulp-sourcemaps');
const order = require('gulp-order');
const rename = require('gulp-rename');
const csso = require('gulp-csso');
const clean = require('gulp-clean');
const plumber = require('gulp-plumber');
const browserSync = require('browser-sync').create();

const base = {
    source: `.`,
    destination: `assets`,
};

const files = {
    html: {
        source: `${base.source}/*.html`
    },
    styles: {
        source: `${base.source}/styles/styles.scss`,
        watch: `styles/**/*`,
        destination: `${base.destination}/styles/`,
    },
    scripts: {
        source: `${base.source}/scripts/*.js`,
        watch: `scripts/**/*`,
        destination: `${base.destination}/scripts/`,
    },
    vendors: {
        source: `${base.source}/scripts/vendors/**/*`,
    },
    images: {
        source: `${base.source}/images/**/*`,
        destination: `${base.destination}/images/`,
    },
    copy: [
        `${base.source}/fonts/**/*`,
        `${base.source}/views/**/*`
    ]
};

const showError = err => console.log(err.message);

gulp.task('images', () =>
    gulp.src(files.images.source)
        .pipe(image({quiet: true}))
        .pipe(gulp.dest(files.images.destination))
        .pipe(browserSync.stream()));

gulp.task('copy', () =>
    gulp.src(files.copy, {base: base.source})
        .pipe(gulp.dest(base.destination))
        .pipe(browserSync.stream()));

gulp.task('clean', () =>
    gulp.src(base.destination, {read: false, allowEmpty: true})
        .pipe(clean()));

gulp.task('html', () =>
    gulp.src(files.html.source)
        .pipe(browserSync.stream()));

gulp.task('scripts', () =>
    gulp.src(files.scripts.source)
        .pipe(plumber({errorHandler: showError}))
        .pipe(sourcemaps.init())
        .pipe(concat('main.js'))
        .pipe(babel({presets: ['env']}))
        .pipe(addsrc(files.vendors.source))
        .pipe(order(['jquery.js', '!main.js']))
        .pipe(concat('all.js'))
        .pipe(uglify())
        .pipe(sourcemaps.write('./maps'))
        .pipe(gulp.dest(files.scripts.destination))
        .pipe(browserSync.stream()));

gulp.task('styles', () =>
    gulp.src(files.styles.source)
        .pipe(plumber({errorHandler: showError}))
        .pipe(sourcemaps.init())
        .pipe(sass())
        .pipe(autoprefixer({browsers: ['last 2 versions']}))
        .pipe(combinemq())
        .pipe(csso())
        .pipe(cleanCSS({compatibility: 'ie8'}))
        .pipe(rename('all.css'))
        .pipe(sourcemaps.write('./maps'))
        .pipe(gulp.dest(files.styles.destination))
        .pipe(browserSync.stream()));

gulp.task('watch', done => {
    gulp.watch(files.scripts.watch || files.scripts.source, gulp.series('scripts'));
    gulp.watch(files.styles.watch || files.styles.source, gulp.series('styles'));
    gulp.watch(files.images.watch || files.images.source, gulp.series('images'));
    gulp.watch(files.html.watch || files.html.source, gulp.series('html'));
    gulp.watch(files.copy, gulp.series('copy'));
    done();
});

gulp.task('browsersync', done => {
    browserSync.init({
        logLevel: 'silent',
        notify: false,
        server: {baseDir: base.source}
    }, done);
});

gulp.task('build', gulp.series('clean', gulp.parallel('html', 'scripts', 'styles', 'images', 'copy')));
gulp.task('default', gulp.series('build', gulp.parallel('watch', 'browsersync')));