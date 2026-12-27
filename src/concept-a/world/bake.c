/* Berekent het indirecte licht (hemel en weerkaatsing) voor elke zijde in scene.mjs. Alleen nodig bij het maken, niet in de browser.
   Invoer: tekst van bake.mjs. Uitvoer: 1024x1024x4 floats (rgb + geldig). */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#include <omp.h>
typedef struct { double x, y, z; } V;
static V v(double x, double y, double z) { V r = {x, y, z}; return r; }
static V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static V mul(V a, double s) { return v(a.x * s, a.y * s, a.z * s); }
static V had(V a, V b) { return v(a.x * b.x, a.y * b.y, a.z * b.z); }
static double dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
typedef struct { double mn[3], mx[3]; V col; int zone; double cx, cz, co, si; int rot; } Box;
typedef struct { V sun, sc, top, hor; } Zone;
static Box B[400]; static int nb; static Zone Z[8]; static int nz;
static uint64_t next(uint64_t *s) { uint64_t x = *s; x ^= x << 13; x ^= x >> 7; x ^= x << 17; return *s = x; }
static double rnd(uint64_t *s) { return (next(s) >> 11) * (1.0 / 9007199254740992.0); }
/* dichtstbijzijnde treffer; any = stop bij de eerste */
static int hit(V o, V d, double tmax, double *t, V *n, int any) {
  int best = -1; double tb = tmax;
  for (int i = 0; i < nb; i++) {
    Box *b = &B[i]; double O[3] = {o.x, o.y, o.z}, D[3] = {d.x, d.y, d.z};
    if (b->rot) { double x = o.x - b->cx, z = o.z - b->cz; O[0] = x * b->co - z * b->si; O[2] = x * b->si + z * b->co; D[0] = d.x * b->co - d.z * b->si; D[2] = d.x * b->si + d.z * b->co; }
    double t0 = 1e-4, t1 = tb; int a0 = -1;
    for (int a = 0; a < 3; a++) {
      double inv = 1.0 / (fabs(D[a]) < 1e-12 ? 1e-12 : D[a]), p = (b->mn[a] - O[a]) * inv, q = (b->mx[a] - O[a]) * inv;
      if (p > q) { double s = p; p = q; q = s; }
      if (p > t0) { t0 = p; a0 = a; } if (q < t1) t1 = q; if (t0 > t1) goto nxt;
    }
    if (a0 < 0) goto nxt;
    if (any) return i;
    tb = t0; best = i; { double N[3] = {0, 0, 0}; N[a0] = D[a0] > 0 ? -1 : 1; *n = b->rot ? v(N[0] * b->co + N[2] * b->si, N[1], -N[0] * b->si + N[2] * b->co) : v(N[0], N[1], N[2]); }
    nxt:;
  }
  *t = tb; return best;
}
static int inside(V p) { for (int i = 0; i < nb; i++) { Box *b = &B[i]; if (b->rot) continue; if (p.x > b->mn[0] + 1e-3 && p.x < b->mx[0] - 1e-3 && p.y > b->mn[1] + 1e-3 && p.y < b->mx[1] - 1e-3 && p.z > b->mn[2] + 1e-3 && p.z < b->mx[2] - 1e-3) return 1; } return 0; }
static V cosdir(V n, uint64_t *s) { double u = 6.283185307 * rnd(s), r2 = rnd(s), r = sqrt(r2); V a = fabs(n.x) > .5 ? v(0, 1, 0) : v(1, 0, 0);
  V t = v(a.y * n.z - a.z * n.y, a.z * n.x - a.x * n.z, a.x * n.y - a.y * n.x); t = mul(t, 1 / sqrt(dot(t, t))); V b = v(n.y * t.z - n.z * t.y, n.z * t.x - n.x * t.z, n.x * t.y - n.y * t.x);
  return add(add(mul(t, r * cos(u)), mul(b, r * sin(u))), mul(n, sqrt(1 - r2))); }
static V sky(Zone *z, V d) { double h = d.y < 0 ? 0 : d.y, k = pow(1 - h, 3); return d.y < -.02 ? mul(v(.35, .3, .38), .5) : add(mul(z->top, 1 - k), mul(z->hor, k)); }
int main(int c, char **a) {
  FILE *f = fopen(a[1], "r"); int spp = atoi(a[3]), nc; if (fscanf(f, "%d", &nz) != 1) return 1;
  #define R(x) if (fscanf(f, "%lf", &(x)) != 1) return 2
  #define I(x) if (fscanf(f, "%d", &(x)) != 1) return 3
  #define RV(q) R(q.x); R(q.y); R(q.z)
  for (int i = 0; i < nz; i++) { RV(Z[i].sun); RV(Z[i].sc); RV(Z[i].top); RV(Z[i].hor); }
  I(nb); for (int i = 0; i < nb; i++) { double r; for (int k = 0; k < 3; k++) R(B[i].mn[k]); for (int k = 0; k < 3; k++) R(B[i].mx[k]); RV(B[i].col); I(B[i].zone); R(B[i].cx); R(B[i].cz); R(r); B[i].rot = r != 0 || B[i].cx || B[i].cz; B[i].co = cos(r); B[i].si = sin(r); }
  I(nc); int S = 1024; float *out = calloc(S * S * 4, 4);
  for (int q = 0; q < nc; q++) {
    int bi, ax, s, u, w, nu, nv, px, py; I(bi); I(ax); I(s); I(u); I(w); I(nu); I(nv); I(px); I(py);
    Box *b = &B[bi]; Zone *zn = &Z[b->zone];
    #pragma omp parallel for schedule(dynamic, 2)
    for (int j = 0; j < nv; j++) for (int i = 0; i < nu; i++) {
      double P[3], e = .012; P[ax] = s > 0 ? b->mx[ax] : b->mn[ax];
      double lu = b->mx[u] - b->mn[u], lv = b->mx[w] - b->mn[w];
      P[u] = b->mn[u] + fmin(fmax(lu * i / (nu - 1), e), lu - e); P[w] = b->mn[w] + fmin(fmax(lv * j / (nv - 1), e), lv - e);
      double N[3] = {0, 0, 0}; N[ax] = s; V n = v(N[0], N[1], N[2]), p = add(v(P[0], P[1], P[2]), mul(n, .012)); float *o = out + ((py + j) * S + px + i) * 4;
      if (inside(p)) { o[3] = 0; continue; }
      uint64_t sd = 88172645463325252ull ^ ((uint64_t)(q + 1) * 7919 * 1000003 + j * 6151 + i * 31 + 7) * 2654435761ull; for (int k = 0; k < 8; k++) next(&sd);
      V L = v(0, 0, 0);
      for (int m = 0; m < spp; m++) {
        V O = p, NN = n, th = v(1, 1, 1);
        for (int k = 0; k < 6; k++) {
          V d = cosdir(NN, &sd), hn; double t; int h = hit(O, d, 1e4, &t, &hn, 0);
          if (h < 0) { L = add(L, had(th, sky(zn, d))); break; }
          O = add(add(O, mul(d, t)), mul(hn, 1e-3)); NN = hn; th = had(th, B[h].col);
          double nl = dot(hn, zn->sun); if (nl > 0) { double tt; V x; if (hit(O, zn->sun, 1e4, &tt, &x, 1) < 0) L = add(L, mul(had(th, zn->sc), nl)); }
        }
      }
      o[0] = L.x / spp; o[1] = L.y / spp; o[2] = L.z / spp; o[3] = 1;
    }
  }
  FILE *g = fopen(a[2], "wb"); fwrite(out, 4, S * S * 4, g); fclose(g); return 0;
}
