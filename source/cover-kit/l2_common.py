def B(t, tp, g, m, s, p, v, q, th, a):
    return dict(t=t, tp=tp, g=g, m=m, s=s, p=p,
                v=[tuple(x.split('=', 1)) for x in v.split('|')], q=q, th=th, a=a)
