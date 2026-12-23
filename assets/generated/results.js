window.EXPERIMENTS = {
  "settings": {
    "dataset": "Kodak24",
    "optimizer": "Adam",
    "lr": 0.001,
    "decayEvery": 1000,
    "decay": 0.5,
    "torch": "2.8.0+cu128",
    "seed": 42,
    "modelSeed": 2026
  },
  "cases": [
    {
      "id": "ablation-23-gaussian-25-128-48-asymmetric-1000",
      "group": "ablation",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "asymmetric",
      "params": 22275,
      "seconds": 6.499402412213385,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 31.626046529791743,
          "ssim": 0.7662175297737122
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/clean.png",
        "noisy": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/noisy.png",
        "denoised": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/denoised.png",
        "error": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/error.png",
        "gaussian-blur": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/gaussian-blur.png",
        "median": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/median.png",
        "non-local-means": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.010581628419458866,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.54679170616876,
          "ssim": 0.218200221657753,
          "loss": 0.008408820256590843,
          "seconds": 0.23469379637390375,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.36649962862361,
          "ssim": 0.6223779320716858,
          "loss": 0.005587317980825901,
          "seconds": 0.7795429956167936,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.242677666981884,
          "ssim": 0.7499664425849915,
          "loss": 0.005229459144175053,
          "seconds": 1.7723620599135756,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.48303619530793,
          "ssim": 0.7700169682502747,
          "loss": 0.005078358110040426,
          "seconds": 3.3691310975700617,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 31.626046529791743,
          "ssim": 0.7662175297737122,
          "loss": 0.004901483654975891,
          "seconds": 6.448405209928751,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-asymmetric-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "ablation-23-gaussian-25-128-48-full-1000",
      "group": "ablation",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.65762616507709,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 32.187097561232115,
          "ssim": 0.7955834865570068
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.010600866749882698,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.48797764929775,
          "ssim": 0.21660716831684113,
          "loss": 0.008456176146864891,
          "seconds": 0.22580210492014885,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.186447738608855,
          "ssim": 0.622483491897583,
          "loss": 0.005615999456495047,
          "seconds": 0.8485860070213675,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.432069121743694,
          "ssim": 0.7578793168067932,
          "loss": 0.005261200945824385,
          "seconds": 1.977502427995205,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.9322815517995,
          "ssim": 0.7875749468803406,
          "loss": 0.005144831724464893,
          "seconds": 3.8479919070377946,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.187097561232115,
          "ssim": 0.7955834865570068,
          "loss": 0.005038801115006208,
          "seconds": 7.535317122004926,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "ablation-23-gaussian-25-128-48-no-consistency-1000",
      "group": "ablation",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "no-consistency",
      "params": 22275,
      "seconds": 3.736454046331346,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 31.335159347765106,
          "ssim": 0.7198352217674255
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/clean.png",
        "noisy": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/noisy.png",
        "denoised": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/denoised.png",
        "error": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/error.png",
        "gaussian-blur": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/gaussian-blur.png",
        "median": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/median.png",
        "non-local-means": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.00779024139046669,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.606165829763597,
          "ssim": 0.22029685974121094,
          "loss": 0.008284030482172966,
          "seconds": 0.1581461913883686,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.65186862552535,
          "ssim": 0.6282443404197693,
          "loss": 0.005303225480020046,
          "seconds": 0.48613801319152117,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.250028457832485,
          "ssim": 0.723809540271759,
          "loss": 0.005010032095015049,
          "seconds": 1.0872261598706245,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.427870984221606,
          "ssim": 0.7345514893531799,
          "loss": 0.004903645254671574,
          "seconds": 2.0439369678497314,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 31.335159347765106,
          "ssim": 0.7198352217674255,
          "loss": 0.004764974117279053,
          "seconds": 3.6942590614780784,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-consistency-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "ablation-23-gaussian-25-128-48-no-residual-1000",
      "group": "ablation",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "no-residual",
      "params": 22275,
      "seconds": 7.179975827224553,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 16.835470571804052,
          "ssim": 0.19115424156188965
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/clean.png",
        "noisy": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/noisy.png",
        "denoised": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/denoised.png",
        "error": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/error.png",
        "gaussian-blur": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/gaussian-blur.png",
        "median": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/median.png",
        "non-local-means": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.007958347909152508,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 16.6629728757218,
          "ssim": 0.19336874783039093,
          "loss": 1.1147146778966999e-06,
          "seconds": 0.22646518237888813,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 16.71789638755692,
          "ssim": 0.1926412731409073,
          "loss": 7.304044657985287e-08,
          "seconds": 0.8262697560712695,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 16.752304334721057,
          "ssim": 0.19208776950836182,
          "loss": 2.534575571644382e-08,
          "seconds": 1.8937178030610085,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 16.79621586416601,
          "ssim": 0.1914714127779007,
          "loss": 9.88194415185717e-09,
          "seconds": 3.680017468519509,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 16.835470571804052,
          "ssim": 0.19115424156188965,
          "loss": 3.1638380804110966e-09,
          "seconds": 7.145187201909721,
          "image": "assets/generated/ablation-23-gaussian-25-128-48-no-residual-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "benchmark-01-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "01",
      "name": "Kodak 01",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.943391325883567,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.126288883109964,
          "ssim": 0.8283064961433411
        },
        "ZS-N2N": {
          "psnr": 32.63563781187265,
          "ssim": 0.9349441528320312
        },
        "Gaussian blur": {
          "psnr": 24.918941927908666,
          "ssim": 0.7385987639427185
        },
        "Median": {
          "psnr": 24.39991776302561,
          "ssim": 0.6909800171852112
        },
        "Non-local means": {
          "psnr": 30.197823784986284,
          "ssim": 0.880305826663971
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.126288883109964,
          "ssim": 0.8283064961433411,
          "loss": null,
          "seconds": 0.012364002875983715
        },
        {
          "step": 25,
          "psnr": 28.083995920955434,
          "ssim": 0.832751989364624,
          "loss": 0.0029869298450648785,
          "seconds": 0.09725952707231045
        },
        {
          "step": 100,
          "psnr": 29.844363618506012,
          "ssim": 0.8674693703651428,
          "loss": 0.002452034270390868,
          "seconds": 0.3251428212970495
        },
        {
          "step": 250,
          "psnr": 32.33489189616676,
          "ssim": 0.9224014282226562,
          "loss": 0.002192687476053834,
          "seconds": 0.8010861119255424
        },
        {
          "step": 500,
          "psnr": 32.50189628856706,
          "ssim": 0.9268407821655273,
          "loss": 0.0021591114345937967,
          "seconds": 1.71004908811301
        },
        {
          "step": 1000,
          "psnr": 32.59441006278277,
          "ssim": 0.9307977557182312,
          "loss": 0.002120380522683263,
          "seconds": 3.662402925081551
        },
        {
          "step": 1500,
          "psnr": 32.61894493866022,
          "ssim": 0.93302983045578,
          "loss": 0.002107069594785571,
          "seconds": 5.684075335972011
        },
        {
          "step": 2000,
          "psnr": 32.63563781187265,
          "ssim": 0.9349441528320312,
          "loss": 0.0020956338848918676,
          "seconds": 7.943128993734717
        }
      ]
    },
    {
      "id": "benchmark-01-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "01",
      "name": "Kodak 01",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.314415815286338,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.282301458782683,
          "ssim": 0.5547096133232117
        },
        "ZS-N2N": {
          "psnr": 27.759649186483717,
          "ssim": 0.8391122817993164
        },
        "Gaussian blur": {
          "psnr": 23.945225672458974,
          "ssim": 0.6584265232086182
        },
        "Median": {
          "psnr": 22.793705796679138,
          "ssim": 0.5690501928329468
        },
        "Non-local means": {
          "psnr": 25.839176470935875,
          "ssim": 0.7308340668678284
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.282301458782683,
          "ssim": 0.5547096133232117,
          "loss": null,
          "seconds": 0.022564447484910488
        },
        {
          "step": 25,
          "psnr": 21.79087537533117,
          "ssim": 0.6073384284973145,
          "loss": 0.009493672288954258,
          "seconds": 0.21574994083493948
        },
        {
          "step": 100,
          "psnr": 26.67676296605083,
          "ssim": 0.7832056879997253,
          "loss": 0.007083806209266186,
          "seconds": 0.7314258711412549
        },
        {
          "step": 250,
          "psnr": 27.037967336601145,
          "ssim": 0.7987303733825684,
          "loss": 0.006912524811923504,
          "seconds": 1.82106177136302
        },
        {
          "step": 500,
          "psnr": 27.427453351156558,
          "ssim": 0.821768045425415,
          "loss": 0.00676555372774601,
          "seconds": 3.641329779289663
        },
        {
          "step": 1000,
          "psnr": 27.680460876140486,
          "ssim": 0.8362637162208557,
          "loss": 0.006637314800173044,
          "seconds": 7.255420214496553
        },
        {
          "step": 1500,
          "psnr": 27.750125798080695,
          "ssim": 0.8384649157524109,
          "loss": 0.006583003327250481,
          "seconds": 10.703582058660686
        },
        {
          "step": 2000,
          "psnr": 27.759649186483717,
          "ssim": 0.8391122817993164,
          "loss": 0.006548556499183178,
          "seconds": 14.31415805593133
        }
      ]
    },
    {
      "id": "benchmark-01-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "01",
      "name": "Kodak 01",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.795971975661814,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.612088889264568,
          "ssim": 0.30548882484436035
        },
        "ZS-N2N": {
          "psnr": 23.664463645357927,
          "ssim": 0.6697400212287903
        },
        "Gaussian blur": {
          "psnr": 21.64350290249873,
          "ssim": 0.520775556564331
        },
        "Median": {
          "psnr": 19.89184702681743,
          "ssim": 0.4119727313518524
        },
        "Non-local means": {
          "psnr": 22.35669730424113,
          "ssim": 0.531085729598999
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.612088889264568,
          "ssim": 0.30548882484436035,
          "loss": null,
          "seconds": 0.012698770500719547
        },
        {
          "step": 25,
          "psnr": 19.110850048702403,
          "ssim": 0.47028374671936035,
          "loss": 0.0253728199750185,
          "seconds": 0.14080898370593786
        },
        {
          "step": 100,
          "psnr": 22.785681853722547,
          "ssim": 0.6238946318626404,
          "loss": 0.021242253482341766,
          "seconds": 0.4859536178410053
        },
        {
          "step": 250,
          "psnr": 22.953579351910236,
          "ssim": 0.6336316466331482,
          "loss": 0.021026665344834328,
          "seconds": 1.565557586029172
        },
        {
          "step": 500,
          "psnr": 23.237512491534744,
          "ssim": 0.6497268676757812,
          "loss": 0.020697442814707756,
          "seconds": 3.3780156038701534
        },
        {
          "step": 1000,
          "psnr": 23.507123047601684,
          "ssim": 0.6649525165557861,
          "loss": 0.020324019715189934,
          "seconds": 6.939243135973811
        },
        {
          "step": 1500,
          "psnr": 23.63084689079966,
          "ssim": 0.669182538986206,
          "loss": 0.020163562148809433,
          "seconds": 10.399313205853105
        },
        {
          "step": 2000,
          "psnr": 23.664463645357927,
          "ssim": 0.6697400212287903,
          "loss": 0.020039724186062813,
          "seconds": 13.795716349035501
        }
      ]
    },
    {
      "id": "benchmark-01-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "01",
      "name": "Kodak 01",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.121011599898338,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.766605861692804,
          "ssim": 0.28694531321525574
        },
        "ZS-N2N": {
          "psnr": 23.789134579384115,
          "ssim": 0.6744802594184875
        },
        "Gaussian blur": {
          "psnr": 21.41113709042086,
          "ssim": 0.5264298319816589
        },
        "Median": {
          "psnr": 19.18991739304317,
          "ssim": 0.39800897240638733
        },
        "Non-local means": {
          "psnr": 22.322575445037938,
          "ssim": 0.5326988697052002
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.766605861692804,
          "ssim": 0.28694531321525574,
          "loss": null,
          "seconds": 0.017735673114657402
        },
        {
          "step": 25,
          "psnr": 19.073820782601384,
          "ssim": 0.47392359375953674,
          "loss": 0.02979416958987713,
          "seconds": 0.20018916577100754
        },
        {
          "step": 100,
          "psnr": 22.871067695312632,
          "ssim": 0.6319050192832947,
          "loss": 0.025486698374152184,
          "seconds": 0.6854731496423483
        },
        {
          "step": 250,
          "psnr": 23.14957122943977,
          "ssim": 0.6412962675094604,
          "loss": 0.025118965655565262,
          "seconds": 1.6625644508749247
        },
        {
          "step": 500,
          "psnr": 23.52097471416489,
          "ssim": 0.6538053750991821,
          "loss": 0.024691205471754074,
          "seconds": 3.3784355400130153
        },
        {
          "step": 1000,
          "psnr": 23.79061996447064,
          "ssim": 0.6727873682975769,
          "loss": 0.02426980622112751,
          "seconds": 6.94018641859293
        },
        {
          "step": 1500,
          "psnr": 23.845639401016605,
          "ssim": 0.6748583912849426,
          "loss": 0.02412998117506504,
          "seconds": 10.54101541172713
        },
        {
          "step": 2000,
          "psnr": 23.789134579384115,
          "ssim": 0.6744802594184875,
          "loss": 0.024029292166233063,
          "seconds": 14.12064070161432
        }
      ]
    },
    {
      "id": "benchmark-01-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "01",
      "name": "Kodak 01",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.454565551131964,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.765071225514145,
          "ssim": 0.4540744721889496
        },
        "ZS-N2N": {
          "psnr": 26.180385620843467,
          "ssim": 0.7863116264343262
        },
        "Gaussian blur": {
          "psnr": 23.230751951981688,
          "ssim": 0.6267994046211243
        },
        "Median": {
          "psnr": 21.724722823781853,
          "ssim": 0.5274415612220764
        },
        "Non-local means": {
          "psnr": 24.62982408305934,
          "ssim": 0.6800790429115295
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 17.765071225514145,
          "ssim": 0.4540744721889496,
          "loss": null,
          "seconds": 0.01591813936829567
        },
        {
          "step": 25,
          "psnr": 20.59015507437122,
          "ssim": 0.5571563839912415,
          "loss": 0.014409667812287807,
          "seconds": 0.19313650205731392
        },
        {
          "step": 100,
          "psnr": 25.193516797320328,
          "ssim": 0.7413946986198425,
          "loss": 0.011279755271971226,
          "seconds": 0.7486729314550757
        },
        {
          "step": 250,
          "psnr": 25.509274777569033,
          "ssim": 0.7500843405723572,
          "loss": 0.011060955934226513,
          "seconds": 1.851380248554051
        },
        {
          "step": 500,
          "psnr": 25.832959850406922,
          "ssim": 0.76165771484375,
          "loss": 0.010840567760169506,
          "seconds": 3.6799369221553206
        },
        {
          "step": 1000,
          "psnr": 26.087478277894824,
          "ssim": 0.7763554453849792,
          "loss": 0.010634073987603188,
          "seconds": 7.251641653478146
        },
        {
          "step": 1500,
          "psnr": 26.18276933437071,
          "ssim": 0.7839754223823547,
          "loss": 0.010549305006861687,
          "seconds": 10.848515686579049
        },
        {
          "step": 2000,
          "psnr": 26.180385620843467,
          "ssim": 0.7863116264343262,
          "loss": 0.01048622652888298,
          "seconds": 14.454341110773385
        }
      ]
    },
    {
      "id": "benchmark-01-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "01",
      "name": "Kodak 01",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 10.674027780070901,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.770610075769195,
          "ssim": 0.5892618298530579
        },
        "ZS-N2N": {
          "psnr": 28.19471979118044,
          "ssim": 0.8532419204711914
        },
        "Gaussian blur": {
          "psnr": 24.081624178745884,
          "ssim": 0.6824776530265808
        },
        "Median": {
          "psnr": 22.943888325970523,
          "ssim": 0.6018884778022766
        },
        "Non-local means": {
          "psnr": 26.319695836773754,
          "ssim": 0.7785411477088928
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.770610075769195,
          "ssim": 0.5892618298530579,
          "loss": null,
          "seconds": 0.023493352346122265
        },
        {
          "step": 25,
          "psnr": 22.206888318807636,
          "ssim": 0.6377000212669373,
          "loss": 0.00863797776401043,
          "seconds": 0.218436979688704
        },
        {
          "step": 100,
          "psnr": 27.05851950910791,
          "ssim": 0.8114733695983887,
          "loss": 0.006467266008257866,
          "seconds": 0.6228254092857242
        },
        {
          "step": 250,
          "psnr": 27.546618195026078,
          "ssim": 0.8253007531166077,
          "loss": 0.00626419810578227,
          "seconds": 1.640185797587037
        },
        {
          "step": 500,
          "psnr": 27.763734536972887,
          "ssim": 0.8329800963401794,
          "loss": 0.0061727967113256454,
          "seconds": 3.454777895472944
        },
        {
          "step": 1000,
          "psnr": 28.0898354933858,
          "ssim": 0.8454762101173401,
          "loss": 0.006044675130397081,
          "seconds": 6.386363159865141
        },
        {
          "step": 1500,
          "psnr": 28.141980635316944,
          "ssim": 0.8496696949005127,
          "loss": 0.006007530260831118,
          "seconds": 8.349109350703657
        },
        {
          "step": 2000,
          "psnr": 28.19471979118044,
          "ssim": 0.8532419204711914,
          "loss": 0.005975129548460245,
          "seconds": 10.673823876306415
        }
      ]
    },
    {
      "id": "benchmark-02-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "02",
      "name": "Kodak 02",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.494105261750519,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.1645027667081,
          "ssim": 0.634556233882904
        },
        "ZS-N2N": {
          "psnr": 34.54368809313382,
          "ssim": 0.8851244449615479
        },
        "Gaussian blur": {
          "psnr": 31.470950773831618,
          "ssim": 0.8167345523834229
        },
        "Median": {
          "psnr": 30.674396276701223,
          "ssim": 0.7542839050292969
        },
        "Non-local means": {
          "psnr": 33.511843655025956,
          "ssim": 0.8473349213600159
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.1645027667081,
          "ssim": 0.634556233882904,
          "loss": null,
          "seconds": 0.0251722214743495
        },
        {
          "step": 25,
          "psnr": 27.99162496158472,
          "ssim": 0.64202481508255,
          "loss": 0.0019805156625807285,
          "seconds": 0.1315201809629798
        },
        {
          "step": 100,
          "psnr": 29.77643661508365,
          "ssim": 0.6994485855102539,
          "loss": 0.00157974474132061,
          "seconds": 0.3694868376478553
        },
        {
          "step": 250,
          "psnr": 33.540943581672856,
          "ssim": 0.853092610836029,
          "loss": 0.0012681407388299704,
          "seconds": 0.8186599677428603
        },
        {
          "step": 500,
          "psnr": 34.00889835581306,
          "ssim": 0.8698871731758118,
          "loss": 0.00123317982070148,
          "seconds": 1.9839121624827385
        },
        {
          "step": 1000,
          "psnr": 34.38861732619156,
          "ssim": 0.8811238408088684,
          "loss": 0.0011888501467183232,
          "seconds": 4.165826159529388
        },
        {
          "step": 1500,
          "psnr": 34.4768426453098,
          "ssim": 0.8835094571113586,
          "loss": 0.0011799830244854093,
          "seconds": 5.963365351781249
        },
        {
          "step": 2000,
          "psnr": 34.54368809313382,
          "ssim": 0.8851244449615479,
          "loss": 0.0011725884396582842,
          "seconds": 7.493916959501803
        }
      ]
    },
    {
      "id": "benchmark-02-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "02",
      "name": "Kodak 02",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.576188765466213,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.55257353327692,
          "ssim": 0.2839738130569458
        },
        "ZS-N2N": {
          "psnr": 29.903707094487682,
          "ssim": 0.7462139129638672
        },
        "Gaussian blur": {
          "psnr": 28.269612091269387,
          "ssim": 0.6384055018424988
        },
        "Median": {
          "psnr": 26.465568965403527,
          "ssim": 0.5143317580223083
        },
        "Non-local means": {
          "psnr": 29.56102622004996,
          "ssim": 0.7187359929084778
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.55257353327692,
          "ssim": 0.2839738130569458,
          "loss": null,
          "seconds": 0.01236738171428442
        },
        {
          "step": 25,
          "psnr": 21.82096860527903,
          "ssim": 0.3292326033115387,
          "loss": 0.008230362087488174,
          "seconds": 0.18101472966372967
        },
        {
          "step": 100,
          "psnr": 28.57115765241793,
          "ssim": 0.6630622744560242,
          "loss": 0.005554648581892252,
          "seconds": 0.7218743590638041
        },
        {
          "step": 250,
          "psnr": 29.28381740588566,
          "ssim": 0.7095667719841003,
          "loss": 0.0053635998629033566,
          "seconds": 1.8486446514725685
        },
        {
          "step": 500,
          "psnr": 29.663646224581598,
          "ssim": 0.7339556813240051,
          "loss": 0.005251772236078978,
          "seconds": 3.6748408935964108
        },
        {
          "step": 1000,
          "psnr": 29.617345637420215,
          "ssim": 0.7409955859184265,
          "loss": 0.005200343206524849,
          "seconds": 7.273745030164719
        },
        {
          "step": 1500,
          "psnr": 29.858087234441832,
          "ssim": 0.7445816993713379,
          "loss": 0.005162851419299841,
          "seconds": 10.92668140027672
        },
        {
          "step": 2000,
          "psnr": 29.903707094487682,
          "ssim": 0.7462139129638672,
          "loss": 0.005138986278325319,
          "seconds": 14.575922553427517
        }
      ]
    },
    {
      "id": "benchmark-02-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "02",
      "name": "Kodak 02",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 11.288232867605984,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.19838329761396,
          "ssim": 0.11934182047843933
        },
        "ZS-N2N": {
          "psnr": 25.871154944226163,
          "ssim": 0.5907453894615173
        },
        "Gaussian blur": {
          "psnr": 23.800425885505135,
          "ssim": 0.4112747013568878
        },
        "Median": {
          "psnr": 21.69678508812464,
          "ssim": 0.2830926775932312
        },
        "Non-local means": {
          "psnr": 26.28717011565609,
          "ssim": 0.6037631034851074
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 15.19838329761396,
          "ssim": 0.11934182047843933,
          "loss": null,
          "seconds": 0.0208620335906744
        },
        {
          "step": 25,
          "psnr": 19.56759927207788,
          "ssim": 0.22531099617481232,
          "loss": 0.021158330142498016,
          "seconds": 0.20808433927595615
        },
        {
          "step": 100,
          "psnr": 25.151383548473035,
          "ssim": 0.5330109000205994,
          "loss": 0.01675896905362606,
          "seconds": 0.5831716377288103
        },
        {
          "step": 250,
          "psnr": 25.3912848645615,
          "ssim": 0.5677447319030762,
          "loss": 0.016534848138689995,
          "seconds": 1.4896832536906004
        },
        {
          "step": 500,
          "psnr": 25.177829619083006,
          "ssim": 0.5808641910552979,
          "loss": 0.01636541821062565,
          "seconds": 2.8219685358926654
        },
        {
          "step": 1000,
          "psnr": 25.49214684747345,
          "ssim": 0.5901718735694885,
          "loss": 0.01612229272723198,
          "seconds": 4.703689556568861
        },
        {
          "step": 1500,
          "psnr": 25.8576375826462,
          "ssim": 0.5927796959877014,
          "loss": 0.016035964712500572,
          "seconds": 7.987540372647345
        },
        {
          "step": 2000,
          "psnr": 25.871154944226163,
          "ssim": 0.5907453894615173,
          "loss": 0.015980349853634834,
          "seconds": 11.287964635528624
        }
      ]
    },
    {
      "id": "benchmark-02-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "02",
      "name": "Kodak 02",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.738425307907164,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.082989534941918,
          "ssim": 0.15354739129543304
        },
        "ZS-N2N": {
          "psnr": 27.10267430607641,
          "ssim": 0.6307810544967651
        },
        "Gaussian blur": {
          "psnr": 24.424855977944688,
          "ssim": 0.47616052627563477
        },
        "Median": {
          "psnr": 21.59170143845408,
          "ssim": 0.3118060827255249
        },
        "Non-local means": {
          "psnr": 26.10632259721379,
          "ssim": 0.5988630652427673
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 15.082989534941918,
          "ssim": 0.15354739129543304,
          "loss": null,
          "seconds": 0.02031988650560379
        },
        {
          "step": 25,
          "psnr": 20.21846862991722,
          "ssim": 0.2714102864265442,
          "loss": 0.021999632939696312,
          "seconds": 0.21310244128108025
        },
        {
          "step": 100,
          "psnr": 25.980415306169288,
          "ssim": 0.5607576370239258,
          "loss": 0.017866598442196846,
          "seconds": 0.749240268021822
        },
        {
          "step": 250,
          "psnr": 26.703616932648018,
          "ssim": 0.6092892289161682,
          "loss": 0.017461689189076424,
          "seconds": 1.5039873393252492
        },
        {
          "step": 500,
          "psnr": 27.066922390975307,
          "ssim": 0.6321576833724976,
          "loss": 0.01718965731561184,
          "seconds": 3.2930358462035656
        },
        {
          "step": 1000,
          "psnr": 27.111771494884145,
          "ssim": 0.6347545981407166,
          "loss": 0.016977539286017418,
          "seconds": 6.619064396247268
        },
        {
          "step": 1500,
          "psnr": 27.157976167177438,
          "ssim": 0.6344273686408997,
          "loss": 0.01687249168753624,
          "seconds": 10.168691728264093
        },
        {
          "step": 2000,
          "psnr": 27.10267430607641,
          "ssim": 0.6307810544967651,
          "loss": 0.016807351261377335,
          "seconds": 13.738135838881135
        }
      ]
    },
    {
      "id": "benchmark-02-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "02",
      "name": "Kodak 02",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.450629256665707,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 19.08700806543384,
          "ssim": 0.2809433043003082
        },
        "ZS-N2N": {
          "psnr": 29.468446109641924,
          "ssim": 0.7377644181251526
        },
        "Gaussian blur": {
          "psnr": 27.5272910020672,
          "ssim": 0.6282628178596497
        },
        "Median": {
          "psnr": 25.433599577286017,
          "ssim": 0.5013158917427063
        },
        "Non-local means": {
          "psnr": 27.990579182301065,
          "ssim": 0.6833288669586182
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 19.08700806543384,
          "ssim": 0.2809433043003082,
          "loss": null,
          "seconds": 0.018569625914096832
        },
        {
          "step": 25,
          "psnr": 21.74048741938121,
          "ssim": 0.33987942337989807,
          "loss": 0.010304813273251057,
          "seconds": 0.1914093904197216
        },
        {
          "step": 100,
          "psnr": 27.77861969531599,
          "ssim": 0.6432058811187744,
          "loss": 0.0076239085756242275,
          "seconds": 0.7525000683963299
        },
        {
          "step": 250,
          "psnr": 28.88834837798688,
          "ssim": 0.7027731537818909,
          "loss": 0.007336902432143688,
          "seconds": 1.8420059476047754
        },
        {
          "step": 500,
          "psnr": 29.2080482995144,
          "ssim": 0.7273404598236084,
          "loss": 0.007205425761640072,
          "seconds": 3.6778964241966605
        },
        {
          "step": 1000,
          "psnr": 29.329541713164318,
          "ssim": 0.7342284321784973,
          "loss": 0.007115059997886419,
          "seconds": 7.301667152903974
        },
        {
          "step": 1500,
          "psnr": 29.464808958377585,
          "ssim": 0.7376644015312195,
          "loss": 0.007030983455479145,
          "seconds": 10.91018493566662
        },
        {
          "step": 2000,
          "psnr": 29.468446109641924,
          "ssim": 0.7377644181251526,
          "loss": 0.006981285288929939,
          "seconds": 14.450388765893877
        }
      ]
    },
    {
      "id": "benchmark-02-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "02",
      "name": "Kodak 02",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.395829437300563,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 22.073549269320033,
          "ssim": 0.410176157951355
        },
        "ZS-N2N": {
          "psnr": 31.110931471924978,
          "ssim": 0.8026480674743652
        },
        "Gaussian blur": {
          "psnr": 29.347819937206147,
          "ssim": 0.7219393849372864
        },
        "Median": {
          "psnr": 27.611208559193166,
          "ssim": 0.6169072985649109
        },
        "Non-local means": {
          "psnr": 28.985120087679654,
          "ssim": 0.7473282814025879
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 22.073549269320033,
          "ssim": 0.410176157951355,
          "loss": null,
          "seconds": 0.01685445476323366
        },
        {
          "step": 25,
          "psnr": 23.545800515069377,
          "ssim": 0.445864200592041,
          "loss": 0.005849787034094334,
          "seconds": 0.1800703350454569
        },
        {
          "step": 100,
          "psnr": 28.56520676514279,
          "ssim": 0.6711122393608093,
          "loss": 0.004291498102247715,
          "seconds": 0.7385833440348506
        },
        {
          "step": 250,
          "psnr": 30.32352487257558,
          "ssim": 0.7654251456260681,
          "loss": 0.003977184649556875,
          "seconds": 1.8280212730169296
        },
        {
          "step": 500,
          "psnr": 30.584864463077782,
          "ssim": 0.7839831709861755,
          "loss": 0.003901880234479904,
          "seconds": 3.6757581969723105
        },
        {
          "step": 1000,
          "psnr": 30.915688835763614,
          "ssim": 0.7960309982299805,
          "loss": 0.003832320449873805,
          "seconds": 7.089101728983223
        },
        {
          "step": 1500,
          "psnr": 31.03974777821813,
          "ssim": 0.8003109097480774,
          "loss": 0.0038007721304893494,
          "seconds": 10.716624087654054
        },
        {
          "step": 2000,
          "psnr": 31.110931471924978,
          "ssim": 0.8026480674743652,
          "loss": 0.0037755807861685753,
          "seconds": 14.395412990823388
        }
      ]
    },
    {
      "id": "benchmark-03-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "03",
      "name": "Kodak 03",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 9.475911742076278,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.21222795925219,
          "ssim": 0.5938883423805237
        },
        "ZS-N2N": {
          "psnr": 35.10076747544683,
          "ssim": 0.9001273512840271
        },
        "Gaussian blur": {
          "psnr": 31.445517591651964,
          "ssim": 0.8283554911613464
        },
        "Median": {
          "psnr": 31.10072527878596,
          "ssim": 0.7761626839637756
        },
        "Non-local means": {
          "psnr": 35.65486250837986,
          "ssim": 0.9274366497993469
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.21222795925219,
          "ssim": 0.5938883423805237,
          "loss": null,
          "seconds": 0.022473610006272793
        },
        {
          "step": 25,
          "psnr": 28.089385766143575,
          "ssim": 0.6023338437080383,
          "loss": 0.0021012560464441776,
          "seconds": 0.2097236094996333
        },
        {
          "step": 100,
          "psnr": 29.652731060588483,
          "ssim": 0.6579320430755615,
          "loss": 0.0016940151108428836,
          "seconds": 0.7038356997072697
        },
        {
          "step": 250,
          "psnr": 33.19069213852687,
          "ssim": 0.8159089684486389,
          "loss": 0.0013986235717311502,
          "seconds": 1.6373108811676502
        },
        {
          "step": 500,
          "psnr": 34.02956415907971,
          "ssim": 0.8515793681144714,
          "loss": 0.0013290472561493516,
          "seconds": 2.4645580733194947
        },
        {
          "step": 1000,
          "psnr": 34.80156327245301,
          "ssim": 0.8857191205024719,
          "loss": 0.0012598002795130014,
          "seconds": 4.098411347717047
        },
        {
          "step": 1500,
          "psnr": 34.969184099164785,
          "ssim": 0.8942708969116211,
          "loss": 0.0012392466887831688,
          "seconds": 7.05721440166235
        },
        {
          "step": 2000,
          "psnr": 35.10076747544683,
          "ssim": 0.9001273512840271,
          "loss": 0.0012218295596539974,
          "seconds": 9.47566626034677
        }
      ]
    },
    {
      "id": "benchmark-03-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "03",
      "name": "Kodak 03",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.36189863923937,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.462014377617965,
          "ssim": 0.273092120885849
        },
        "ZS-N2N": {
          "psnr": 30.274142147300797,
          "ssim": 0.7776258587837219
        },
        "Gaussian blur": {
          "psnr": 28.15579089543072,
          "ssim": 0.6255912780761719
        },
        "Median": {
          "psnr": 26.595442212203437,
          "ssim": 0.5115167498588562
        },
        "Non-local means": {
          "psnr": 30.983073056757778,
          "ssim": 0.8292303085327148
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.462014377617965,
          "ssim": 0.273092120885849,
          "loss": null,
          "seconds": 0.024501245468854904
        },
        {
          "step": 25,
          "psnr": 21.491232124960355,
          "ssim": 0.30559292435646057,
          "loss": 0.00860534980893135,
          "seconds": 0.22168261744081974
        },
        {
          "step": 100,
          "psnr": 28.06223069787816,
          "ssim": 0.6115443110466003,
          "loss": 0.005929066799581051,
          "seconds": 0.7964955363422632
        },
        {
          "step": 250,
          "psnr": 28.889477735840586,
          "ssim": 0.6750118732452393,
          "loss": 0.005706823896616697,
          "seconds": 1.7833188585937023
        },
        {
          "step": 500,
          "psnr": 29.282915038944974,
          "ssim": 0.7172842025756836,
          "loss": 0.005560200195759535,
          "seconds": 3.5906819412484765
        },
        {
          "step": 1000,
          "psnr": 29.87676303337676,
          "ssim": 0.7568946480751038,
          "loss": 0.00539270369336009,
          "seconds": 7.205971556715667
        },
        {
          "step": 1500,
          "psnr": 30.07111099724595,
          "ssim": 0.767867386341095,
          "loss": 0.005331017542630434,
          "seconds": 10.808770503848791
        },
        {
          "step": 2000,
          "psnr": 30.274142147300797,
          "ssim": 0.7776258587837219,
          "loss": 0.005270138382911682,
          "seconds": 14.361644750460982
        }
      ]
    },
    {
      "id": "benchmark-03-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "03",
      "name": "Kodak 03",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.797215094789863,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.91307092434478,
          "ssim": 0.12192665785551071
        },
        "ZS-N2N": {
          "psnr": 25.52800058697162,
          "ssim": 0.5991851091384888
        },
        "Gaussian blur": {
          "psnr": 23.639573961965272,
          "ssim": 0.39293280243873596
        },
        "Median": {
          "psnr": 21.700620833962336,
          "ssim": 0.2838321030139923
        },
        "Non-local means": {
          "psnr": 26.718340453945682,
          "ssim": 0.6914311051368713
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.91307092434478,
          "ssim": 0.12192665785551071,
          "loss": null,
          "seconds": 0.012383258901536465
        },
        {
          "step": 25,
          "psnr": 18.968983969501828,
          "ssim": 0.21601136028766632,
          "loss": 0.023079536855220795,
          "seconds": 0.17027218267321587
        },
        {
          "step": 100,
          "psnr": 24.057276096116304,
          "ssim": 0.4664282500743866,
          "loss": 0.018518414348363876,
          "seconds": 0.7227158192545176
        },
        {
          "step": 250,
          "psnr": 24.587978768948634,
          "ssim": 0.5075586438179016,
          "loss": 0.01819874532520771,
          "seconds": 1.6978592351078987
        },
        {
          "step": 500,
          "psnr": 24.89988086397984,
          "ssim": 0.5416945815086365,
          "loss": 0.017920099198818207,
          "seconds": 2.998846700415015
        },
        {
          "step": 1000,
          "psnr": 25.262294749046852,
          "ssim": 0.5734427571296692,
          "loss": 0.01757771335542202,
          "seconds": 5.712566290050745
        },
        {
          "step": 1500,
          "psnr": 25.478716321562885,
          "ssim": 0.5925371646881104,
          "loss": 0.01736912876367569,
          "seconds": 9.2742699412629
        },
        {
          "step": 2000,
          "psnr": 25.52800058697162,
          "ssim": 0.5991851091384888,
          "loss": 0.017261605709791183,
          "seconds": 12.796994952484965
        }
      ]
    },
    {
      "id": "benchmark-03-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "03",
      "name": "Kodak 03",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.603302957490087,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.350619024452765,
          "ssim": 0.13144701719284058
        },
        "ZS-N2N": {
          "psnr": 26.532979201843418,
          "ssim": 0.6045105457305908
        },
        "Gaussian blur": {
          "psnr": 23.826362439705832,
          "ssim": 0.4256798028945923
        },
        "Median": {
          "psnr": 21.13211097359415,
          "ssim": 0.279306024312973
        },
        "Non-local means": {
          "psnr": 26.71439389191844,
          "ssim": 0.7007179260253906
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.350619024452765,
          "ssim": 0.13144701719284058,
          "loss": null,
          "seconds": 0.02239386923611164
        },
        {
          "step": 25,
          "psnr": 19.339702967284065,
          "ssim": 0.23765695095062256,
          "loss": 0.026108963415026665,
          "seconds": 0.203962373547256
        },
        {
          "step": 100,
          "psnr": 24.88723850071821,
          "ssim": 0.4871272146701813,
          "loss": 0.02158988267183304,
          "seconds": 0.7631753338500857
        },
        {
          "step": 250,
          "psnr": 25.196554918921468,
          "ssim": 0.5213445425033569,
          "loss": 0.021308913826942444,
          "seconds": 1.8778714425861835
        },
        {
          "step": 500,
          "psnr": 25.768180571441043,
          "ssim": 0.556019127368927,
          "loss": 0.02080048993229866,
          "seconds": 3.7391641875728965
        },
        {
          "step": 1000,
          "psnr": 26.241091057509045,
          "ssim": 0.5923131108283997,
          "loss": 0.020310726016759872,
          "seconds": 7.312288940884173
        },
        {
          "step": 1500,
          "psnr": 26.437410019148363,
          "ssim": 0.6011414527893066,
          "loss": 0.020111367106437683,
          "seconds": 10.974984854459763
        },
        {
          "step": 2000,
          "psnr": 26.532979201843418,
          "ssim": 0.6045105457305908,
          "loss": 0.019960759207606316,
          "seconds": 14.60299457795918
        }
      ]
    },
    {
      "id": "benchmark-03-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "03",
      "name": "Kodak 03",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.318708304315805,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 18.302658072332953,
          "ssim": 0.23632879555225372
        },
        "ZS-N2N": {
          "psnr": 29.225789940490294,
          "ssim": 0.7426104545593262
        },
        "Gaussian blur": {
          "psnr": 27.050808092657107,
          "ssim": 0.5884057879447937
        },
        "Median": {
          "psnr": 24.92848457975368,
          "ssim": 0.4660983085632324
        },
        "Non-local means": {
          "psnr": 29.034659508418173,
          "ssim": 0.7868207097053528
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 18.302658072332953,
          "ssim": 0.23632879555225372,
          "loss": null,
          "seconds": 0.01824783906340599
        },
        {
          "step": 25,
          "psnr": 20.677872341939768,
          "ssim": 0.2950456142425537,
          "loss": 0.01251814141869545,
          "seconds": 0.20662203803658485
        },
        {
          "step": 100,
          "psnr": 26.999180295424985,
          "ssim": 0.5835607051849365,
          "loss": 0.009327394887804985,
          "seconds": 0.757086300291121
        },
        {
          "step": 250,
          "psnr": 27.78090058243382,
          "ssim": 0.6361956596374512,
          "loss": 0.009056885726749897,
          "seconds": 1.8534712763503194
        },
        {
          "step": 500,
          "psnr": 28.31264421180856,
          "ssim": 0.6773714423179626,
          "loss": 0.008849907666444778,
          "seconds": 3.6502991784363985
        },
        {
          "step": 1000,
          "psnr": 28.950562657512013,
          "ssim": 0.7192651629447937,
          "loss": 0.00858776830136776,
          "seconds": 7.24639559071511
        },
        {
          "step": 1500,
          "psnr": 29.198947906810808,
          "ssim": 0.735443651676178,
          "loss": 0.008474600501358509,
          "seconds": 10.762452701106668
        },
        {
          "step": 2000,
          "psnr": 29.225789940490294,
          "ssim": 0.7426104545593262,
          "loss": 0.008420847356319427,
          "seconds": 14.318424686789513
        }
      ]
    },
    {
      "id": "benchmark-03-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "03",
      "name": "Kodak 03",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.324076235294342,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 21.330903857651947,
          "ssim": 0.3429607152938843
        },
        "ZS-N2N": {
          "psnr": 31.06842473241366,
          "ssim": 0.8007345199584961
        },
        "Gaussian blur": {
          "psnr": 28.957294381569113,
          "ssim": 0.6943268179893494
        },
        "Median": {
          "psnr": 27.336507489112716,
          "ssim": 0.5935826301574707
        },
        "Non-local means": {
          "psnr": 29.826910085627393,
          "ssim": 0.827399730682373
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 21.330903857651947,
          "ssim": 0.3429607152938843,
          "loss": null,
          "seconds": 0.015691480599343777
        },
        {
          "step": 25,
          "psnr": 22.48890345859283,
          "ssim": 0.37521132826805115,
          "loss": 0.007194788660854101,
          "seconds": 0.19321825075894594
        },
        {
          "step": 100,
          "psnr": 28.43895533165409,
          "ssim": 0.6443922519683838,
          "loss": 0.005116958171129227,
          "seconds": 0.7415140848606825
        },
        {
          "step": 250,
          "psnr": 29.494848664276017,
          "ssim": 0.7070460319519043,
          "loss": 0.004887574352324009,
          "seconds": 1.8136308155953884
        },
        {
          "step": 500,
          "psnr": 30.09238015769646,
          "ssim": 0.7438545227050781,
          "loss": 0.004736360162496567,
          "seconds": 3.6273926477879286
        },
        {
          "step": 1000,
          "psnr": 30.787480841076125,
          "ssim": 0.7852253913879395,
          "loss": 0.0045692212879657745,
          "seconds": 7.1962724551558495
        },
        {
          "step": 1500,
          "psnr": 30.96194326004056,
          "ssim": 0.7943308353424072,
          "loss": 0.004514539148658514,
          "seconds": 10.766348535194993
        },
        {
          "step": 2000,
          "psnr": 31.06842473241366,
          "ssim": 0.8007345199584961,
          "loss": 0.004469697829335928,
          "seconds": 14.323793862946332
        }
      ]
    },
    {
      "id": "benchmark-04-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "04",
      "name": "Portrait",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 9.492618195712566,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.10989319596743,
          "ssim": 0.5455215573310852
        },
        "ZS-N2N": {
          "psnr": 36.247914309351266,
          "ssim": 0.8930911421775818
        },
        "Gaussian blur": {
          "psnr": 34.544749015967554,
          "ssim": 0.8541120886802673
        },
        "Median": {
          "psnr": 33.230355536183225,
          "ssim": 0.7941600680351257
        },
        "Non-local means": {
          "psnr": 36.3292503765482,
          "ssim": 0.8963486552238464
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 28.10989319596743,
          "ssim": 0.5455215573310852,
          "loss": null,
          "seconds": 0.012372078374028206,
          "image": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 27.958192359342032,
          "ssim": 0.5574538707733154,
          "loss": 0.0018812118796631694,
          "seconds": 0.20052158646285534,
          "image": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 30.940623808209445,
          "ssim": 0.685337245464325,
          "loss": 0.001367651973851025,
          "seconds": 0.6132087763398886,
          "image": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 34.991521168069866,
          "ssim": 0.8535151481628418,
          "loss": 0.001124550704844296,
          "seconds": 1.613061087206006,
          "image": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 35.45121055781546,
          "ssim": 0.8691696524620056,
          "loss": 0.001092864666134119,
          "seconds": 3.024621454998851,
          "image": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 35.946802552923074,
          "ssim": 0.8845381140708923,
          "loss": 0.0010621151886880398,
          "seconds": 5.014122622087598,
          "image": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 36.1236245891396,
          "ssim": 0.8896369338035583,
          "loss": 0.0010516177862882614,
          "seconds": 7.391093655489385,
          "image": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 36.247914309351266,
          "ssim": 0.8930911421775818,
          "loss": 0.0010420356411486864,
          "seconds": 9.410355896688998,
          "image": "assets/generated/benchmark-04-gaussian-10-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-04-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "04",
      "name": "Portrait",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.81574477814138,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.172617945105063,
          "ssim": 0.19864414632320404
        },
        "ZS-N2N": {
          "psnr": 31.605347792493,
          "ssim": 0.7660922408103943
        },
        "Gaussian blur": {
          "psnr": 29.36785267605101,
          "ssim": 0.6184309124946594
        },
        "Median": {
          "psnr": 27.335255822003525,
          "ssim": 0.49925851821899414
        },
        "Non-local means": {
          "psnr": 32.99065876158559,
          "ssim": 0.8347688317298889
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.172617945105063,
          "ssim": 0.19864414632320404,
          "loss": null,
          "seconds": 0.022553718648850918,
          "image": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.802861314701513,
          "ssim": 0.2511742115020752,
          "loss": 0.008504028432071209,
          "seconds": 0.26792327407747507,
          "image": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.91012053096739,
          "ssim": 0.6643974184989929,
          "loss": 0.005769094917923212,
          "seconds": 0.9189943140372634,
          "image": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 30.71117200786402,
          "ssim": 0.7149789929389954,
          "loss": 0.005630419589579105,
          "seconds": 2.0585007779300213,
          "image": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.07458798601591,
          "ssim": 0.7342092394828796,
          "loss": 0.005551313981413841,
          "seconds": 3.875346585176885,
          "image": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 31.19089811081529,
          "ssim": 0.7546100616455078,
          "loss": 0.0054976134561002254,
          "seconds": 7.484925069846213,
          "image": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 31.547562829947935,
          "ssim": 0.76143479347229,
          "loss": 0.005434396211057901,
          "seconds": 11.125536759383976,
          "image": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 31.605347792493,
          "ssim": 0.7660922408103943,
          "loss": 0.005412224680185318,
          "seconds": 14.751161266118288,
          "image": "assets/generated/benchmark-04-gaussian-25-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-04-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "04",
      "name": "Portrait",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.487202946096659,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.423775886219026,
          "ssim": 0.07291052490472794
        },
        "ZS-N2N": {
          "psnr": 27.811741650315803,
          "ssim": 0.6045097708702087
        },
        "Gaussian blur": {
          "psnr": 24.159254733335146,
          "ssim": 0.3488257825374603
        },
        "Median": {
          "psnr": 21.76171310296144,
          "ssim": 0.24158285558223724
        },
        "Non-local means": {
          "psnr": 29.57170937210121,
          "ssim": 0.7418182492256165
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 14.423775886219026,
          "ssim": 0.07291052490472794,
          "loss": null,
          "seconds": 0.027620415203273296,
          "image": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 19.734509295071593,
          "ssim": 0.17997372150421143,
          "loss": 0.024467995390295982,
          "seconds": 0.28503501135855913,
          "image": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 27.178279675777407,
          "ssim": 0.5701653957366943,
          "loss": 0.019787823781371117,
          "seconds": 0.7777027348056436,
          "image": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 27.0731557386719,
          "ssim": 0.5873001217842102,
          "loss": 0.019929977133870125,
          "seconds": 1.8914913441985846,
          "image": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 27.233281044972504,
          "ssim": 0.6003260612487793,
          "loss": 0.01960056833922863,
          "seconds": 3.73177576623857,
          "image": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 27.299677915552493,
          "ssim": 0.605771005153656,
          "loss": 0.019557511433959007,
          "seconds": 7.400526944547892,
          "image": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 27.789592084810913,
          "ssim": 0.6055877208709717,
          "loss": 0.01932818815112114,
          "seconds": 11.155401574447751,
          "image": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 27.811741650315803,
          "ssim": 0.6045097708702087,
          "loss": 0.019258270040154457,
          "seconds": 14.46026892401278,
          "image": "assets/generated/benchmark-04-gaussian-50-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-04-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "04",
      "name": "Portrait",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 15.164583344012499,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.81152452191431,
          "ssim": 0.07257260382175446
        },
        "ZS-N2N": {
          "psnr": 27.93561798043925,
          "ssim": 0.5932881236076355
        },
        "Gaussian blur": {
          "psnr": 23.65427606831286,
          "ssim": 0.33432498574256897
        },
        "Median": {
          "psnr": 20.889587282183793,
          "ssim": 0.22089827060699463
        },
        "Non-local means": {
          "psnr": 29.202807447401028,
          "ssim": 0.7072332501411438
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 13.81152452191431,
          "ssim": 0.07257260382175446,
          "loss": null,
          "seconds": 0.018376306630671024,
          "image": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 19.749259773087566,
          "ssim": 0.1881725788116455,
          "loss": 0.027780013158917427,
          "seconds": 0.2699041133746505,
          "image": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 27.284844070922514,
          "ssim": 0.5668435096740723,
          "loss": 0.022755950689315796,
          "seconds": 0.8932572901248932,
          "image": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 27.57555582805038,
          "ssim": 0.5848528742790222,
          "loss": 0.022650714963674545,
          "seconds": 2.064040613360703,
          "image": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 27.71611872619863,
          "ssim": 0.5900576710700989,
          "loss": 0.022521691396832466,
          "seconds": 3.9688316034153104,
          "image": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 27.897737240210336,
          "ssim": 0.5956792831420898,
          "loss": 0.022329725325107574,
          "seconds": 7.658483621664345,
          "image": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 27.95060426780337,
          "ssim": 0.5959778428077698,
          "loss": 0.022235186770558357,
          "seconds": 11.335930139757693,
          "image": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 27.93561798043925,
          "ssim": 0.5932881236076355,
          "loss": 0.022151697427034378,
          "seconds": 15.0979139264673,
          "image": "assets/generated/benchmark-04-poisson-10-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-04-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "04",
      "name": "Portrait",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.862604153342545,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.77979589157529,
          "ssim": 0.14379023015499115
        },
        "ZS-N2N": {
          "psnr": 30.516477267884543,
          "ssim": 0.7126719951629639
        },
        "Gaussian blur": {
          "psnr": 27.327371936724738,
          "ssim": 0.5135311484336853
        },
        "Median": {
          "psnr": 24.958970654331438,
          "ssim": 0.38598576188087463
        },
        "Non-local means": {
          "psnr": 31.3856845339757,
          "ssim": 0.7856099009513855
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 17.77979589157529,
          "ssim": 0.14379023015499115,
          "loss": null,
          "seconds": 0.02128569968044758,
          "image": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 20.918000387368068,
          "ssim": 0.22513405978679657,
          "loss": 0.013014926575124264,
          "seconds": 0.2718250807374716,
          "image": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.247766982878275,
          "ssim": 0.6481056213378906,
          "loss": 0.009517150931060314,
          "seconds": 0.9190167458727956,
          "image": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 29.571116624192783,
          "ssim": 0.667428731918335,
          "loss": 0.009412789717316628,
          "seconds": 2.0543213207274675,
          "image": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 29.97447564529982,
          "ssim": 0.6861178278923035,
          "loss": 0.009294736199080944,
          "seconds": 3.897870747372508,
          "image": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 30.321039904909185,
          "ssim": 0.7030254006385803,
          "loss": 0.00917423889040947,
          "seconds": 7.506630287505686,
          "image": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 30.43693163616812,
          "ssim": 0.7087042927742004,
          "loss": 0.009118996560573578,
          "seconds": 11.17211432568729,
          "image": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 30.516477267884543,
          "ssim": 0.7126719951629639,
          "loss": 0.009071461856365204,
          "seconds": 14.804346361197531,
          "image": "assets/generated/benchmark-04-poisson-25-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-04-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "04",
      "name": "Portrait",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.401824568398297,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.81822423763294,
          "ssim": 0.22863554954528809
        },
        "ZS-N2N": {
          "psnr": 32.29011750995984,
          "ssim": 0.7866608500480652
        },
        "Gaussian blur": {
          "psnr": 29.945692053242507,
          "ssim": 0.649715006351471
        },
        "Median": {
          "psnr": 27.81686710067262,
          "ssim": 0.5286055207252502
        },
        "Non-local means": {
          "psnr": 32.90256608266379,
          "ssim": 0.8247845768928528
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.81822423763294,
          "ssim": 0.22863554954528809,
          "loss": null,
          "seconds": 0.016502809710800648,
          "image": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 22.215366422295784,
          "ssim": 0.27202489972114563,
          "loss": 0.007533034775406122,
          "seconds": 0.24948802031576633,
          "image": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.912644458528316,
          "ssim": 0.6581948399543762,
          "loss": 0.005059130024164915,
          "seconds": 1.0064993351697922,
          "image": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.228826061124092,
          "ssim": 0.730961263179779,
          "loss": 0.00489954836666584,
          "seconds": 2.18427518568933,
          "image": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.635460161992054,
          "ssim": 0.7519782185554504,
          "loss": 0.004824052564799786,
          "seconds": 4.0202173897996545,
          "image": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.07982070054915,
          "ssim": 0.7752177715301514,
          "loss": 0.004743833094835281,
          "seconds": 6.646769101731479,
          "image": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 32.24319376160117,
          "ssim": 0.7827299237251282,
          "loss": 0.004713606089353561,
          "seconds": 9.651504532434046,
          "image": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 32.29011750995984,
          "ssim": 0.7866608500480652,
          "loss": 0.0046982839703559875,
          "seconds": 12.359887308441103,
          "image": "assets/generated/benchmark-04-poisson-50-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-05-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "05",
      "name": "Kodak 05",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 10.017006372101605,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.233383061342913,
          "ssim": 0.8787458539009094
        },
        "ZS-N2N": {
          "psnr": 30.93678431133071,
          "ssim": 0.9436234831809998
        },
        "Gaussian blur": {
          "psnr": 24.27628476617639,
          "ssim": 0.8246148228645325
        },
        "Median": {
          "psnr": 25.000566694084757,
          "ssim": 0.8356859683990479
        },
        "Non-local means": {
          "psnr": 31.007321766031627,
          "ssim": 0.9304339289665222
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.233383061342913,
          "ssim": 0.8787458539009094,
          "loss": null,
          "seconds": 0.025905908085405827
        },
        {
          "step": 25,
          "psnr": 28.282845048891772,
          "ssim": 0.8851916790008545,
          "loss": 0.003929588943719864,
          "seconds": 0.219923528842628
        },
        {
          "step": 100,
          "psnr": 29.572143677715992,
          "ssim": 0.9064093232154846,
          "loss": 0.003451310331001878,
          "seconds": 0.6457495503127575
        },
        {
          "step": 250,
          "psnr": 31.60809800166488,
          "ssim": 0.940768301486969,
          "loss": 0.0032077960204333067,
          "seconds": 1.6084747351706028
        },
        {
          "step": 500,
          "psnr": 31.677266961475024,
          "ssim": 0.943633496761322,
          "loss": 0.0031151839066296816,
          "seconds": 2.796655216254294
        },
        {
          "step": 1000,
          "psnr": 31.3832262649635,
          "ssim": 0.9439772963523865,
          "loss": 0.003013236913830042,
          "seconds": 5.05576628819108
        },
        {
          "step": 1500,
          "psnr": 31.182687287510554,
          "ssim": 0.9439051151275635,
          "loss": 0.002965920139104128,
          "seconds": 7.2639786610379815
        },
        {
          "step": 2000,
          "psnr": 30.93678431133071,
          "ssim": 0.9436234831809998,
          "loss": 0.002921610837802291,
          "seconds": 10.016579000279307
        }
      ]
    },
    {
      "id": "benchmark-05-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "05",
      "name": "Kodak 05",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.592289165593684,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.606229328217218,
          "ssim": 0.6395217180252075
        },
        "ZS-N2N": {
          "psnr": 26.62283390398326,
          "ssim": 0.8538418412208557
        },
        "Gaussian blur": {
          "psnr": 23.36369209334038,
          "ssim": 0.7605233788490295
        },
        "Median": {
          "psnr": 23.03843072550321,
          "ssim": 0.7243264317512512
        },
        "Non-local means": {
          "psnr": 25.935184954091667,
          "ssim": 0.8074597716331482
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.606229328217218,
          "ssim": 0.6395217180252075,
          "loss": null,
          "seconds": 0.021081218495965004
        },
        {
          "step": 25,
          "psnr": 22.011838417396945,
          "ssim": 0.6942546367645264,
          "loss": 0.009876131080091,
          "seconds": 0.20510835759341717
        },
        {
          "step": 100,
          "psnr": 25.97402935434075,
          "ssim": 0.829021692276001,
          "loss": 0.00790165551006794,
          "seconds": 0.7587663875892758
        },
        {
          "step": 250,
          "psnr": 26.27112455132449,
          "ssim": 0.8390098214149475,
          "loss": 0.00770680932328105,
          "seconds": 1.7448503952473402
        },
        {
          "step": 500,
          "psnr": 26.328072335597543,
          "ssim": 0.8443694710731506,
          "loss": 0.007557424250990152,
          "seconds": 3.571722436696291
        },
        {
          "step": 1000,
          "psnr": 26.562952588513596,
          "ssim": 0.8504394888877869,
          "loss": 0.007387956604361534,
          "seconds": 7.245352626778185
        },
        {
          "step": 1500,
          "psnr": 26.60709567908448,
          "ssim": 0.8524293303489685,
          "loss": 0.007309852167963982,
          "seconds": 10.898237301036716
        },
        {
          "step": 2000,
          "psnr": 26.62283390398326,
          "ssim": 0.8538418412208557,
          "loss": 0.0072377463802695274,
          "seconds": 14.592018108814955
        }
      ]
    },
    {
      "id": "benchmark-05-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "05",
      "name": "Kodak 05",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 9.043229932896793,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.193390221599117,
          "ssim": 0.39061644673347473
        },
        "ZS-N2N": {
          "psnr": 22.215833272615466,
          "ssim": 0.6926553845405579
        },
        "Gaussian blur": {
          "psnr": 21.177948399274477,
          "ssim": 0.6293063759803772
        },
        "Median": {
          "psnr": 20.01923830389601,
          "ssim": 0.5591211318969727
        },
        "Non-local means": {
          "psnr": 22.005909525854484,
          "ssim": 0.6052719950675964
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 15.193390221599117,
          "ssim": 0.39061644673347473,
          "loss": null,
          "seconds": 0.022933085449039936
        },
        {
          "step": 25,
          "psnr": 18.952158397227176,
          "ssim": 0.5489423274993896,
          "loss": 0.023506581783294678,
          "seconds": 0.20767761021852493
        },
        {
          "step": 100,
          "psnr": 21.755888559889588,
          "ssim": 0.6764218807220459,
          "loss": 0.020086204633116722,
          "seconds": 0.7653223220258951
        },
        {
          "step": 250,
          "psnr": 21.93212558883529,
          "ssim": 0.6868717074394226,
          "loss": 0.01968550495803356,
          "seconds": 1.8743219720199704
        },
        {
          "step": 500,
          "psnr": 22.014411620231954,
          "ssim": 0.6920154690742493,
          "loss": 0.019407600164413452,
          "seconds": 2.9784224051982164
        },
        {
          "step": 1000,
          "psnr": 22.078936070730197,
          "ssim": 0.6952483057975769,
          "loss": 0.01907823234796524,
          "seconds": 5.180626545101404
        },
        {
          "step": 1500,
          "psnr": 22.150900618374973,
          "ssim": 0.6948249936103821,
          "loss": 0.018876131623983383,
          "seconds": 7.132725374773145
        },
        {
          "step": 2000,
          "psnr": 22.215833272615466,
          "ssim": 0.6926553845405579,
          "loss": 0.018714221194386482,
          "seconds": 9.043091950006783
        }
      ]
    },
    {
      "id": "benchmark-05-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "05",
      "name": "Kodak 05",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.370324078015983,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.146680661916216,
          "ssim": 0.44114449620246887
        },
        "ZS-N2N": {
          "psnr": 23.318791863744536,
          "ssim": 0.7638601660728455
        },
        "Gaussian blur": {
          "psnr": 21.876077776013624,
          "ssim": 0.6923301219940186
        },
        "Median": {
          "psnr": 19.978283574706367,
          "ssim": 0.5863533616065979
        },
        "Non-local means": {
          "psnr": 21.050323708874572,
          "ssim": 0.6534268260002136
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 15.146680661916216,
          "ssim": 0.44114449620246887,
          "loss": null,
          "seconds": 0.01795821264386177
        },
        {
          "step": 25,
          "psnr": 19.516936888461448,
          "ssim": 0.616339921951294,
          "loss": 0.02446148544549942,
          "seconds": 0.19620621018111706
        },
        {
          "step": 100,
          "psnr": 22.523390920305,
          "ssim": 0.736552894115448,
          "loss": 0.021164774894714355,
          "seconds": 0.7470220876857638
        },
        {
          "step": 250,
          "psnr": 22.769387487952386,
          "ssim": 0.7457846999168396,
          "loss": 0.020708659663796425,
          "seconds": 1.8437079517170787
        },
        {
          "step": 500,
          "psnr": 22.99873110082921,
          "ssim": 0.7530081868171692,
          "loss": 0.020292731001973152,
          "seconds": 3.650965887121856
        },
        {
          "step": 1000,
          "psnr": 23.26634357514,
          "ssim": 0.7613982558250427,
          "loss": 0.019745051860809326,
          "seconds": 7.166923053562641
        },
        {
          "step": 1500,
          "psnr": 23.280328887059873,
          "ssim": 0.7634289264678955,
          "loss": 0.01952235959470272,
          "seconds": 10.747028535231948
        },
        {
          "step": 2000,
          "psnr": 23.318791863744536,
          "ssim": 0.7638601660728455,
          "loss": 0.019320029765367508,
          "seconds": 14.370039134286344
        }
      ]
    },
    {
      "id": "benchmark-05-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "05",
      "name": "Kodak 05",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.100301947444677,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 19.101901771077273,
          "ssim": 0.6216380000114441
        },
        "ZS-N2N": {
          "psnr": 25.969276123696826,
          "ssim": 0.8567946553230286
        },
        "Gaussian blur": {
          "psnr": 23.219417459143084,
          "ssim": 0.7657697796821594
        },
        "Median": {
          "psnr": 22.384022815179044,
          "ssim": 0.7182571291923523
        },
        "Non-local means": {
          "psnr": 23.189598008167277,
          "ssim": 0.7762730717658997
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 19.101901771077273,
          "ssim": 0.6216380000114441,
          "loss": null,
          "seconds": 0.01693449728190899
        },
        {
          "step": 25,
          "psnr": 21.257633226098683,
          "ssim": 0.6996685862541199,
          "loss": 0.012735902331769466,
          "seconds": 0.19672740995883942
        },
        {
          "step": 100,
          "psnr": 25.20018579268227,
          "ssim": 0.8317018151283264,
          "loss": 0.010340376757085323,
          "seconds": 0.7508268700912595
        },
        {
          "step": 250,
          "psnr": 25.429560384764404,
          "ssim": 0.837920606136322,
          "loss": 0.010116628371179104,
          "seconds": 1.8360179867595434
        },
        {
          "step": 500,
          "psnr": 25.61373827088664,
          "ssim": 0.8430182337760925,
          "loss": 0.00992085412144661,
          "seconds": 3.6738649997860193
        },
        {
          "step": 1000,
          "psnr": 25.922191068824517,
          "ssim": 0.8531466126441956,
          "loss": 0.009581757709383965,
          "seconds": 7.240648494102061
        },
        {
          "step": 1500,
          "psnr": 25.978552250734342,
          "ssim": 0.8556861281394958,
          "loss": 0.009456366300582886,
          "seconds": 10.449046527966857
        },
        {
          "step": 2000,
          "psnr": 25.969276123696826,
          "ssim": 0.8567946553230286,
          "loss": 0.009335496462881565,
          "seconds": 14.100042833946645
        }
      ]
    },
    {
      "id": "benchmark-05-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "05",
      "name": "Kodak 05",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.916585300117731,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 22.110505879595358,
          "ssim": 0.7426016926765442
        },
        "ZS-N2N": {
          "psnr": 27.887674622987163,
          "ssim": 0.9025242328643799
        },
        "Gaussian blur": {
          "psnr": 23.798356143632397,
          "ssim": 0.7994109988212585
        },
        "Median": {
          "psnr": 23.552796988751616,
          "ssim": 0.7774755358695984
        },
        "Non-local means": {
          "psnr": 25.718219448612174,
          "ssim": 0.8458690643310547
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 22.110505879595358,
          "ssim": 0.7426016926765442,
          "loss": null,
          "seconds": 0.016486268490552902
        },
        {
          "step": 25,
          "psnr": 23.26659199126768,
          "ssim": 0.7773995399475098,
          "loss": 0.007903097197413445,
          "seconds": 0.16292963176965714
        },
        {
          "step": 100,
          "psnr": 27.17271972736483,
          "ssim": 0.8810737729072571,
          "loss": 0.006416741758584976,
          "seconds": 0.6028196765109897
        },
        {
          "step": 250,
          "psnr": 27.561849853294923,
          "ssim": 0.8911949992179871,
          "loss": 0.006207531783729792,
          "seconds": 1.6601351955905557
        },
        {
          "step": 500,
          "psnr": 27.698112298024007,
          "ssim": 0.8940537571907043,
          "loss": 0.0060838982462882996,
          "seconds": 3.490629700012505
        },
        {
          "step": 1000,
          "psnr": 27.832317289839267,
          "ssim": 0.8995954394340515,
          "loss": 0.0058996547013521194,
          "seconds": 7.070611979812384
        },
        {
          "step": 1500,
          "psnr": 27.898031380746453,
          "ssim": 0.9015513062477112,
          "loss": 0.005816495977342129,
          "seconds": 10.543616368435323
        },
        {
          "step": 2000,
          "psnr": 27.887674622987163,
          "ssim": 0.9025242328643799,
          "loss": 0.005751954857259989,
          "seconds": 13.91633131634444
        }
      ]
    },
    {
      "id": "benchmark-06-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "06",
      "name": "Kodak 06",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 10.488600883632898,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.1197937474294,
          "ssim": 0.8666173815727234
        },
        "ZS-N2N": {
          "psnr": 32.33681640242838,
          "ssim": 0.943784236907959
        },
        "Gaussian blur": {
          "psnr": 25.510662479170914,
          "ssim": 0.7273569703102112
        },
        "Median": {
          "psnr": 24.703373037788783,
          "ssim": 0.6717936396598816
        },
        "Non-local means": {
          "psnr": 29.95311903252962,
          "ssim": 0.8770914077758789
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.1197937474294,
          "ssim": 0.8666173815727234,
          "loss": null,
          "seconds": 0.01929160300642252
        },
        {
          "step": 25,
          "psnr": 27.90614897838825,
          "ssim": 0.8681015968322754,
          "loss": 0.0030080440919846296,
          "seconds": 0.15313684567809105
        },
        {
          "step": 100,
          "psnr": 30.202114115637745,
          "ssim": 0.908877432346344,
          "loss": 0.0023917388170957565,
          "seconds": 0.47729361429810524
        },
        {
          "step": 250,
          "psnr": 32.192606126545876,
          "ssim": 0.942378580570221,
          "loss": 0.0021906865295022726,
          "seconds": 1.0554164983332157
        },
        {
          "step": 500,
          "psnr": 32.36479142379438,
          "ssim": 0.9446801543235779,
          "loss": 0.002151178428903222,
          "seconds": 2.1659986469894648
        },
        {
          "step": 1000,
          "psnr": 32.25088906089553,
          "ssim": 0.9440827369689941,
          "loss": 0.002119961427524686,
          "seconds": 4.467656343244016
        },
        {
          "step": 1500,
          "psnr": 32.350084307806824,
          "ssim": 0.9438340663909912,
          "loss": 0.002096615033224225,
          "seconds": 7.0418420089408755
        },
        {
          "step": 2000,
          "psnr": 32.33681640242838,
          "ssim": 0.943784236907959,
          "loss": 0.002084299921989441,
          "seconds": 10.488085585646331
        }
      ]
    },
    {
      "id": "benchmark-06-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "06",
      "name": "Kodak 06",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 10.320068954490125,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.225189018699265,
          "ssim": 0.563201367855072
        },
        "ZS-N2N": {
          "psnr": 27.195032040381243,
          "ssim": 0.8303775191307068
        },
        "Gaussian blur": {
          "psnr": 24.39349764849588,
          "ssim": 0.6604963541030884
        },
        "Median": {
          "psnr": 23.029420445592432,
          "ssim": 0.5651780962944031
        },
        "Non-local means": {
          "psnr": 25.231288085710016,
          "ssim": 0.653559148311615
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.225189018699265,
          "ssim": 0.563201367855072,
          "loss": null,
          "seconds": 0.012034772895276546
        },
        {
          "step": 25,
          "psnr": 21.73888357285154,
          "ssim": 0.6241323947906494,
          "loss": 0.009585132822394371,
          "seconds": 0.17369657009840012
        },
        {
          "step": 100,
          "psnr": 26.730673227458965,
          "ssim": 0.8196907043457031,
          "loss": 0.007081910502165556,
          "seconds": 0.7285545552149415
        },
        {
          "step": 250,
          "psnr": 26.92443127292837,
          "ssim": 0.8255486488342285,
          "loss": 0.006966697052121162,
          "seconds": 1.830226056277752
        },
        {
          "step": 500,
          "psnr": 27.005419597686007,
          "ssim": 0.8270938992500305,
          "loss": 0.006907840725034475,
          "seconds": 3.6749118752777576
        },
        {
          "step": 1000,
          "psnr": 27.134595312438428,
          "ssim": 0.829742968082428,
          "loss": 0.006787648890167475,
          "seconds": 6.58232145011425
        },
        {
          "step": 1500,
          "psnr": 27.198955749936516,
          "ssim": 0.8304360508918762,
          "loss": 0.006739082280546427,
          "seconds": 8.450142397545278
        },
        {
          "step": 2000,
          "psnr": 27.195032040381243,
          "ssim": 0.8303775191307068,
          "loss": 0.006706953048706055,
          "seconds": 10.319859221577644
        }
      ]
    },
    {
      "id": "benchmark-06-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "06",
      "name": "Kodak 06",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.031227313913405,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.518404112840454,
          "ssim": 0.28145936131477356
        },
        "ZS-N2N": {
          "psnr": 23.27474698112122,
          "ssim": 0.6346253156661987
        },
        "Gaussian blur": {
          "psnr": 21.92380212607704,
          "ssim": 0.5183310508728027
        },
        "Median": {
          "psnr": 20.033429513095044,
          "ssim": 0.40083399415016174
        },
        "Non-local means": {
          "psnr": 22.34008048929905,
          "ssim": 0.42178788781166077
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.518404112840454,
          "ssim": 0.28145936131477356,
          "loss": null,
          "seconds": 0.012166021391749382
        },
        {
          "step": 25,
          "psnr": 19.11803339188132,
          "ssim": 0.46106648445129395,
          "loss": 0.025693979114294052,
          "seconds": 0.16596290282905102
        },
        {
          "step": 100,
          "psnr": 23.120801332353977,
          "ssim": 0.6459421515464783,
          "loss": 0.02137293666601181,
          "seconds": 0.6861162707209587
        },
        {
          "step": 250,
          "psnr": 23.210315124221353,
          "ssim": 0.6484676003456116,
          "loss": 0.021222364157438278,
          "seconds": 1.7782998895272613
        },
        {
          "step": 500,
          "psnr": 23.287836644265496,
          "ssim": 0.6490067839622498,
          "loss": 0.02106335200369358,
          "seconds": 3.5668622655794024
        },
        {
          "step": 1000,
          "psnr": 23.08959109477837,
          "ssim": 0.6441037654876709,
          "loss": 0.021043341606855392,
          "seconds": 7.116370056755841
        },
        {
          "step": 1500,
          "psnr": 23.307076149716472,
          "ssim": 0.6396096348762512,
          "loss": 0.02069244347512722,
          "seconds": 10.679490000009537
        },
        {
          "step": 2000,
          "psnr": 23.27474698112122,
          "ssim": 0.6346253156661987,
          "loss": 0.020605117082595825,
          "seconds": 14.030950329266489
        }
      ]
    },
    {
      "id": "benchmark-06-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "06",
      "name": "Kodak 06",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.924589126370847,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.579000971254159,
          "ssim": 0.2685782015323639
        },
        "ZS-N2N": {
          "psnr": 23.206566792263324,
          "ssim": 0.6288120150566101
        },
        "Gaussian blur": {
          "psnr": 21.566948654416787,
          "ssim": 0.5189405083656311
        },
        "Median": {
          "psnr": 19.279004748985102,
          "ssim": 0.3846515417098999
        },
        "Non-local means": {
          "psnr": 22.191333609637375,
          "ssim": 0.42703279852867126
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.579000971254159,
          "ssim": 0.2685782015323639,
          "loss": null,
          "seconds": 0.016535541974008083
        },
        {
          "step": 25,
          "psnr": 19.00661817607149,
          "ssim": 0.47064754366874695,
          "loss": 0.03083762526512146,
          "seconds": 0.19490689411759377
        },
        {
          "step": 100,
          "psnr": 22.98253006266412,
          "ssim": 0.6456424593925476,
          "loss": 0.02632209099829197,
          "seconds": 0.7468602331355214
        },
        {
          "step": 250,
          "psnr": 23.16965934450139,
          "ssim": 0.6492289900779724,
          "loss": 0.026048697531223297,
          "seconds": 1.8340986389666796
        },
        {
          "step": 500,
          "psnr": 23.12105483848341,
          "ssim": 0.6463583111763,
          "loss": 0.025872647762298584,
          "seconds": 3.615860684774816
        },
        {
          "step": 1000,
          "psnr": 23.28286218725942,
          "ssim": 0.6385229229927063,
          "loss": 0.02546263299882412,
          "seconds": 7.180921453051269
        },
        {
          "step": 1500,
          "psnr": 23.272114014404856,
          "ssim": 0.6337019801139832,
          "loss": 0.025316085666418076,
          "seconds": 10.49703022185713
        },
        {
          "step": 2000,
          "psnr": 23.206566792263324,
          "ssim": 0.6288120150566101,
          "loss": 0.025223294273018837,
          "seconds": 13.924337418749928
        }
      ]
    },
    {
      "id": "benchmark-06-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "06",
      "name": "Kodak 06",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.247810856439173,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.58451557610681,
          "ssim": 0.44831767678260803
        },
        "ZS-N2N": {
          "psnr": 25.715011995397138,
          "ssim": 0.7735862731933594
        },
        "Gaussian blur": {
          "psnr": 23.604946655764792,
          "ssim": 0.6241579651832581
        },
        "Median": {
          "psnr": 21.849285357687904,
          "ssim": 0.5119174122810364
        },
        "Non-local means": {
          "psnr": 23.696535082481255,
          "ssim": 0.5416224002838135
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 17.58451557610681,
          "ssim": 0.44831767678260803,
          "loss": null,
          "seconds": 0.01630062609910965
        },
        {
          "step": 25,
          "psnr": 20.475322070612346,
          "ssim": 0.5639166831970215,
          "loss": 0.01509047020226717,
          "seconds": 0.195770719088614
        },
        {
          "step": 100,
          "psnr": 25.293619488836985,
          "ssim": 0.7697837948799133,
          "loss": 0.011783859692513943,
          "seconds": 0.7454540152102709
        },
        {
          "step": 250,
          "psnr": 25.45452021570808,
          "ssim": 0.7737898826599121,
          "loss": 0.011688027530908585,
          "seconds": 1.8466738071292639
        },
        {
          "step": 500,
          "psnr": 25.64496399606593,
          "ssim": 0.7755288481712341,
          "loss": 0.011469236575067043,
          "seconds": 3.646010395139456
        },
        {
          "step": 1000,
          "psnr": 25.715988876943584,
          "ssim": 0.775017261505127,
          "loss": 0.011336213909089565,
          "seconds": 7.208733468316495
        },
        {
          "step": 1500,
          "psnr": 25.727133551239532,
          "ssim": 0.774381697177887,
          "loss": 0.01127544604241848,
          "seconds": 10.66640770342201
        },
        {
          "step": 2000,
          "psnr": 25.715011995397138,
          "ssim": 0.7735862731933594,
          "loss": 0.011215392500162125,
          "seconds": 14.247523661702871
        }
      ]
    },
    {
      "id": "benchmark-06-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "06",
      "name": "Kodak 06",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.810342609882355,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.600289482250687,
          "ssim": 0.5943304896354675
        },
        "ZS-N2N": {
          "psnr": 27.719494586272333,
          "ssim": 0.8471649289131165
        },
        "Gaussian blur": {
          "psnr": 24.54876581185383,
          "ssim": 0.6728330254554749
        },
        "Median": {
          "psnr": 23.14088113371442,
          "ssim": 0.5800182819366455
        },
        "Non-local means": {
          "psnr": 25.45773415557576,
          "ssim": 0.6778725981712341
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.600289482250687,
          "ssim": 0.5943304896354675,
          "loss": null,
          "seconds": 0.02224880736321211
        },
        {
          "step": 25,
          "psnr": 22.102502540445194,
          "ssim": 0.6505746245384216,
          "loss": 0.009048265404999256,
          "seconds": 0.2133197309449315
        },
        {
          "step": 100,
          "psnr": 27.130759587951616,
          "ssim": 0.8361814022064209,
          "loss": 0.0066965436562895775,
          "seconds": 0.7586471661925316
        },
        {
          "step": 250,
          "psnr": 27.41613083423306,
          "ssim": 0.8432109951972961,
          "loss": 0.0065597896464169025,
          "seconds": 1.8296815250068903
        },
        {
          "step": 500,
          "psnr": 27.52939208398232,
          "ssim": 0.844270646572113,
          "loss": 0.006487002596259117,
          "seconds": 3.602100838907063
        },
        {
          "step": 1000,
          "psnr": 27.618908302420017,
          "ssim": 0.8465831875801086,
          "loss": 0.006394707597792149,
          "seconds": 6.821445018053055
        },
        {
          "step": 1500,
          "psnr": 27.708748966544942,
          "ssim": 0.8472051620483398,
          "loss": 0.0063512795604765415,
          "seconds": 9.607390780001879
        },
        {
          "step": 2000,
          "psnr": 27.719494586272333,
          "ssim": 0.8471649289131165,
          "loss": 0.006319585721939802,
          "seconds": 12.809997498057783
        }
      ]
    },
    {
      "id": "benchmark-07-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "07",
      "name": "Kodak 07",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.841683220118284,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.135743733885867,
          "ssim": 0.7775190472602844
        },
        "ZS-N2N": {
          "psnr": 33.95066760905125,
          "ssim": 0.9275095462799072
        },
        "Gaussian blur": {
          "psnr": 29.514532424686788,
          "ssim": 0.8890138268470764
        },
        "Median": {
          "psnr": 29.705522970999585,
          "ssim": 0.869318962097168
        },
        "Non-local means": {
          "psnr": 33.71480404915608,
          "ssim": 0.93780517578125
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.135743733885867,
          "ssim": 0.7775190472602844,
          "loss": null,
          "seconds": 0.02504614181816578
        },
        {
          "step": 25,
          "psnr": 28.01026802271683,
          "ssim": 0.7843409180641174,
          "loss": 0.002229926874861121,
          "seconds": 0.2242637202143669
        },
        {
          "step": 100,
          "psnr": 30.32288246187559,
          "ssim": 0.8421582579612732,
          "loss": 0.001829588902182877,
          "seconds": 0.7806170172989368
        },
        {
          "step": 250,
          "psnr": 32.8420307054326,
          "ssim": 0.9039819836616516,
          "loss": 0.001629905542358756,
          "seconds": 1.8845617081969976
        },
        {
          "step": 500,
          "psnr": 33.249879914488865,
          "ssim": 0.9119200706481934,
          "loss": 0.001590602332726121,
          "seconds": 3.6758511988446116
        },
        {
          "step": 1000,
          "psnr": 33.65436701950814,
          "ssim": 0.9208490252494812,
          "loss": 0.0015488197095692158,
          "seconds": 7.269425409846008
        },
        {
          "step": 1500,
          "psnr": 33.8382497053926,
          "ssim": 0.9244713187217712,
          "loss": 0.0015277129132300615,
          "seconds": 10.232718782499433
        },
        {
          "step": 2000,
          "psnr": 33.95066760905125,
          "ssim": 0.9275095462799072,
          "loss": 0.0015127105871215463,
          "seconds": 13.841283890418708
        }
      ]
    },
    {
      "id": "benchmark-07-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "07",
      "name": "Kodak 07",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.386099698022008,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.29132548170641,
          "ssim": 0.48080894351005554
        },
        "ZS-N2N": {
          "psnr": 28.76081155877648,
          "ssim": 0.8218188285827637
        },
        "Gaussian blur": {
          "psnr": 27.100523179382385,
          "ssim": 0.770787239074707
        },
        "Median": {
          "psnr": 25.84806738030442,
          "ssim": 0.7015175819396973
        },
        "Non-local means": {
          "psnr": 28.62189269049889,
          "ssim": 0.8349431157112122
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.29132548170641,
          "ssim": 0.48080894351005554,
          "loss": null,
          "seconds": 0.012038108892738819
        },
        {
          "step": 25,
          "psnr": 21.78366599181225,
          "ssim": 0.5404806137084961,
          "loss": 0.008789125829935074,
          "seconds": 0.14016939792782068
        },
        {
          "step": 100,
          "psnr": 27.093916161785,
          "ssim": 0.7540104985237122,
          "loss": 0.006552318576723337,
          "seconds": 0.46577984746545553
        },
        {
          "step": 250,
          "psnr": 27.55625005710882,
          "ssim": 0.7706852555274963,
          "loss": 0.006394256372004747,
          "seconds": 1.2652274360880256
        },
        {
          "step": 500,
          "psnr": 27.95343049611776,
          "ssim": 0.7855868935585022,
          "loss": 0.006256653927266598,
          "seconds": 2.730298903770745
        },
        {
          "step": 1000,
          "psnr": 28.552310590697125,
          "ssim": 0.8109709620475769,
          "loss": 0.0060931663028895855,
          "seconds": 6.221825344488025
        },
        {
          "step": 1500,
          "psnr": 28.68356969570368,
          "ssim": 0.8172568678855896,
          "loss": 0.00604513892903924,
          "seconds": 9.806062278337777
        },
        {
          "step": 2000,
          "psnr": 28.76081155877648,
          "ssim": 0.8218188285827637,
          "loss": 0.006000658497214317,
          "seconds": 13.385803301818669
        }
      ]
    },
    {
      "id": "benchmark-07-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "07",
      "name": "Kodak 07",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.495758160948753,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.671047346940892,
          "ssim": 0.24980874359607697
        },
        "ZS-N2N": {
          "psnr": 24.42162316965873,
          "ssim": 0.6653106808662415
        },
        "Gaussian blur": {
          "psnr": 23.238845825996858,
          "ssim": 0.5842115879058838
        },
        "Median": {
          "psnr": 21.262219687328766,
          "ssim": 0.49036309123039246
        },
        "Non-local means": {
          "psnr": 23.306977409978433,
          "ssim": 0.5732831358909607
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.671047346940892,
          "ssim": 0.24980874359607697,
          "loss": null,
          "seconds": 0.014977146871387959
        },
        {
          "step": 25,
          "psnr": 19.121387178185213,
          "ssim": 0.41156789660453796,
          "loss": 0.02455570548772812,
          "seconds": 0.17349628917872906
        },
        {
          "step": 100,
          "psnr": 23.51705173906419,
          "ssim": 0.6183328628540039,
          "loss": 0.020396847277879715,
          "seconds": 0.6970552764832973
        },
        {
          "step": 250,
          "psnr": 23.817649690198035,
          "ssim": 0.6324573159217834,
          "loss": 0.020033715292811394,
          "seconds": 1.438439367339015
        },
        {
          "step": 500,
          "psnr": 24.048912536135983,
          "ssim": 0.6454469561576843,
          "loss": 0.019771331921219826,
          "seconds": 2.6964796762913465
        },
        {
          "step": 1000,
          "psnr": 24.194292217006517,
          "ssim": 0.6576849818229675,
          "loss": 0.01949060894548893,
          "seconds": 6.2520864717662334
        },
        {
          "step": 1500,
          "psnr": 24.34840395163826,
          "ssim": 0.6622278690338135,
          "loss": 0.01932777650654316,
          "seconds": 9.787802208214998
        },
        {
          "step": 2000,
          "psnr": 24.42162316965873,
          "ssim": 0.6653106808662415,
          "loss": 0.019214650616049767,
          "seconds": 12.495451555587351
        }
      ]
    },
    {
      "id": "benchmark-07-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "07",
      "name": "Kodak 07",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.999450469389558,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.920616004451293,
          "ssim": 0.2569904625415802
        },
        "ZS-N2N": {
          "psnr": 24.717484728720525,
          "ssim": 0.6729154586791992
        },
        "Gaussian blur": {
          "psnr": 23.03803097500068,
          "ssim": 0.5856737494468689
        },
        "Median": {
          "psnr": 20.509074581567155,
          "ssim": 0.4762825071811676
        },
        "Non-local means": {
          "psnr": 22.643392465333314,
          "ssim": 0.5164368748664856
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.920616004451293,
          "ssim": 0.2569904625415802,
          "loss": null,
          "seconds": 0.020305858924984932
        },
        {
          "step": 25,
          "psnr": 19.1404513308791,
          "ssim": 0.43573296070098877,
          "loss": 0.028542062267661095,
          "seconds": 0.19664793275296688
        },
        {
          "step": 100,
          "psnr": 23.58717563778425,
          "ssim": 0.6201341152191162,
          "loss": 0.024254655465483665,
          "seconds": 0.7008557934314013
        },
        {
          "step": 250,
          "psnr": 24.07228846585335,
          "ssim": 0.6418028473854065,
          "loss": 0.023828528821468353,
          "seconds": 1.7399131003767252
        },
        {
          "step": 500,
          "psnr": 24.388503094559418,
          "ssim": 0.6586628556251526,
          "loss": 0.02349206432700157,
          "seconds": 3.462761658243835
        },
        {
          "step": 1000,
          "psnr": 24.411800923863495,
          "ssim": 0.6679627299308777,
          "loss": 0.023243993520736694,
          "seconds": 7.004305029287934
        },
        {
          "step": 1500,
          "psnr": 24.70043979749255,
          "ssim": 0.6718931198120117,
          "loss": 0.022989921271800995,
          "seconds": 10.49769043829292
        },
        {
          "step": 2000,
          "psnr": 24.717484728720525,
          "ssim": 0.6729154586791992,
          "loss": 0.022877199575304985,
          "seconds": 13.999184519052505
        }
      ]
    },
    {
      "id": "benchmark-07-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "07",
      "name": "Kodak 07",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.955202925950289,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.890908500238105,
          "ssim": 0.4037032127380371
        },
        "ZS-N2N": {
          "psnr": 27.619229738069535,
          "ssim": 0.7852012515068054
        },
        "Gaussian blur": {
          "psnr": 25.932896037052796,
          "ssim": 0.7120802402496338
        },
        "Median": {
          "psnr": 24.115824813115708,
          "ssim": 0.6276053786277771
        },
        "Non-local means": {
          "psnr": 26.580465282694416,
          "ssim": 0.7550588250160217
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 17.890908500238105,
          "ssim": 0.4037032127380371,
          "loss": null,
          "seconds": 0.019727913662791252
        },
        {
          "step": 25,
          "psnr": 20.720465057645416,
          "ssim": 0.5051011443138123,
          "loss": 0.013729026541113853,
          "seconds": 0.2002381170168519
        },
        {
          "step": 100,
          "psnr": 26.006881508798443,
          "ssim": 0.7132863402366638,
          "loss": 0.010615091770887375,
          "seconds": 0.7348174918442965
        },
        {
          "step": 250,
          "psnr": 26.48481110592314,
          "ssim": 0.7320614457130432,
          "loss": 0.010381561703979969,
          "seconds": 1.8032909436151385
        },
        {
          "step": 500,
          "psnr": 26.937050097040153,
          "ssim": 0.7531295418739319,
          "loss": 0.010180073790252209,
          "seconds": 3.588459107093513
        },
        {
          "step": 1000,
          "psnr": 27.416274735439327,
          "ssim": 0.7759323120117188,
          "loss": 0.00995571631938219,
          "seconds": 7.097820684313774
        },
        {
          "step": 1500,
          "psnr": 27.555824963512492,
          "ssim": 0.7819767594337463,
          "loss": 0.009848713874816895,
          "seconds": 10.399683038704097
        },
        {
          "step": 2000,
          "psnr": 27.619229738069535,
          "ssim": 0.7852012515068054,
          "loss": 0.009778562001883984,
          "seconds": 13.95479279384017
        }
      ]
    },
    {
      "id": "benchmark-07-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "07",
      "name": "Kodak 07",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.528045524843037,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.89654909489755,
          "ssim": 0.5217599868774414
        },
        "ZS-N2N": {
          "psnr": 29.374821249467857,
          "ssim": 0.8357207179069519
        },
        "Gaussian blur": {
          "psnr": 27.559760685575082,
          "ssim": 0.7881279587745667
        },
        "Median": {
          "psnr": 26.273856153164566,
          "ssim": 0.7223203778266907
        },
        "Non-local means": {
          "psnr": 28.50424283277389,
          "ssim": 0.8351511359214783
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.89654909489755,
          "ssim": 0.5217599868774414,
          "loss": null,
          "seconds": 0.017030632123351097
        },
        {
          "step": 25,
          "psnr": 22.29999938559689,
          "ssim": 0.5724327564239502,
          "loss": 0.007860688492655754,
          "seconds": 0.1952832229435444
        },
        {
          "step": 100,
          "psnr": 27.678109486359986,
          "ssim": 0.768779456615448,
          "loss": 0.005834262352436781,
          "seconds": 0.747854738496244
        },
        {
          "step": 250,
          "psnr": 28.185227360040336,
          "ssim": 0.7864035964012146,
          "loss": 0.005693142302334309,
          "seconds": 1.846213041804731
        },
        {
          "step": 500,
          "psnr": 28.560190462351095,
          "ssim": 0.8024563789367676,
          "loss": 0.005597402807325125,
          "seconds": 3.6017408249899745
        },
        {
          "step": 1000,
          "psnr": 29.067345808018963,
          "ssim": 0.8247813582420349,
          "loss": 0.005468874238431454,
          "seconds": 7.222168794833124
        },
        {
          "step": 1500,
          "psnr": 29.264759270994773,
          "ssim": 0.8309194445610046,
          "loss": 0.005395349580794573,
          "seconds": 10.875249352306128
        },
        {
          "step": 2000,
          "psnr": 29.374821249467857,
          "ssim": 0.8357207179069519,
          "loss": 0.005351820029318333,
          "seconds": 14.527689578942955
        }
      ]
    },
    {
      "id": "benchmark-08-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "08",
      "name": "Kodak 08",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.611135246232152,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.22505916246743,
          "ssim": 0.8043949007987976
        },
        "ZS-N2N": {
          "psnr": 32.83192692694569,
          "ssim": 0.9224019050598145
        },
        "Gaussian blur": {
          "psnr": 24.711359095242777,
          "ssim": 0.8088650107383728
        },
        "Median": {
          "psnr": 24.894923497561194,
          "ssim": 0.7840185761451721
        },
        "Non-local means": {
          "psnr": 31.977333076614485,
          "ssim": 0.9034959673881531
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.22505916246743,
          "ssim": 0.8043949007987976,
          "loss": null,
          "seconds": 0.015663214027881622
        },
        {
          "step": 25,
          "psnr": 28.01066070314633,
          "ssim": 0.8117163777351379,
          "loss": 0.0027263720985502005,
          "seconds": 0.17895645089447498
        },
        {
          "step": 100,
          "psnr": 29.434038620898605,
          "ssim": 0.8376002311706543,
          "loss": 0.002351220231503248,
          "seconds": 0.7236875547096133
        },
        {
          "step": 250,
          "psnr": 32.00180916396412,
          "ssim": 0.899702787399292,
          "loss": 0.002091256668791175,
          "seconds": 1.8428793558850884
        },
        {
          "step": 500,
          "psnr": 32.60701862445287,
          "ssim": 0.9123578667640686,
          "loss": 0.002034517703577876,
          "seconds": 3.7102263374254107
        },
        {
          "step": 1000,
          "psnr": 32.7354232762459,
          "ssim": 0.9173559546470642,
          "loss": 0.001994258491322398,
          "seconds": 7.333198026753962
        },
        {
          "step": 1500,
          "psnr": 32.781792185147324,
          "ssim": 0.9197726249694824,
          "loss": 0.0019749596249312162,
          "seconds": 10.940108955837786
        },
        {
          "step": 2000,
          "psnr": 32.83192692694569,
          "ssim": 0.9224019050598145,
          "loss": 0.001952259219251573,
          "seconds": 14.61073393188417
        }
      ]
    },
    {
      "id": "benchmark-08-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "08",
      "name": "Kodak 08",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.88968916516751,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.450467662868668,
          "ssim": 0.5509831309318542
        },
        "ZS-N2N": {
          "psnr": 27.62661645200433,
          "ssim": 0.8179764747619629
        },
        "Gaussian blur": {
          "psnr": 23.708640890262387,
          "ssim": 0.7127750515937805
        },
        "Median": {
          "psnr": 23.066011799723253,
          "ssim": 0.6422101855278015
        },
        "Non-local means": {
          "psnr": 27.266596021115785,
          "ssim": 0.8214032649993896
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.450467662868668,
          "ssim": 0.5509831309318542,
          "loss": null,
          "seconds": 0.020978895016014576
        },
        {
          "step": 25,
          "psnr": 21.556247836178887,
          "ssim": 0.5915089249610901,
          "loss": 0.009310577996075153,
          "seconds": 0.2020058101043105
        },
        {
          "step": 100,
          "psnr": 26.03825691958866,
          "ssim": 0.7478891015052795,
          "loss": 0.006958107464015484,
          "seconds": 0.7507258262485266
        },
        {
          "step": 250,
          "psnr": 26.393370785131225,
          "ssim": 0.7690351009368896,
          "loss": 0.006780906580388546,
          "seconds": 1.8292393675073981
        },
        {
          "step": 500,
          "psnr": 26.520494210403157,
          "ssim": 0.7814393639564514,
          "loss": 0.006804088596254587,
          "seconds": 3.302632750943303
        },
        {
          "step": 1000,
          "psnr": 27.34128175416354,
          "ssim": 0.8025057911872864,
          "loss": 0.006433858070522547,
          "seconds": 6.718683537095785
        },
        {
          "step": 1500,
          "psnr": 27.52768527093476,
          "ssim": 0.8126072883605957,
          "loss": 0.0063444385305047035,
          "seconds": 10.313367649912834
        },
        {
          "step": 2000,
          "psnr": 27.62661645200433,
          "ssim": 0.8179764747619629,
          "loss": 0.006281779147684574,
          "seconds": 13.889407958835363
        }
      ]
    },
    {
      "id": "benchmark-08-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "08",
      "name": "Kodak 08",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.718560432083905,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.92893351136946,
          "ssim": 0.3397713601589203
        },
        "ZS-N2N": {
          "psnr": 23.12172912893368,
          "ssim": 0.6783995628356934
        },
        "Gaussian blur": {
          "psnr": 21.404365974947495,
          "ssim": 0.568436861038208
        },
        "Median": {
          "psnr": 20.000553849427817,
          "ssim": 0.47608304023742676
        },
        "Non-local means": {
          "psnr": 23.09043231819512,
          "ssim": 0.677973747253418
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.92893351136946,
          "ssim": 0.3397713601589203,
          "loss": null,
          "seconds": 0.012040757574141026
        },
        {
          "step": 25,
          "psnr": 18.481334444934234,
          "ssim": 0.45895567536354065,
          "loss": 0.024649925529956818,
          "seconds": 0.17555211950093508
        },
        {
          "step": 100,
          "psnr": 22.231125913808143,
          "ssim": 0.6188943386077881,
          "loss": 0.02002675086259842,
          "seconds": 0.7308493191376328
        },
        {
          "step": 250,
          "psnr": 22.462305221187393,
          "ssim": 0.6340594291687012,
          "loss": 0.019720351323485374,
          "seconds": 1.8619997389614582
        },
        {
          "step": 500,
          "psnr": 22.655062442719093,
          "ssim": 0.6479554772377014,
          "loss": 0.019427359104156494,
          "seconds": 3.691703417338431
        },
        {
          "step": 1000,
          "psnr": 22.97391044077002,
          "ssim": 0.6675075888633728,
          "loss": 0.01903245598077774,
          "seconds": 7.380083203315735
        },
        {
          "step": 1500,
          "psnr": 23.082654538694474,
          "ssim": 0.6750674843788147,
          "loss": 0.01887080818414688,
          "seconds": 10.981595017015934
        },
        {
          "step": 2000,
          "psnr": 23.12172912893368,
          "ssim": 0.6783995628356934,
          "loss": 0.0187374334782362,
          "seconds": 14.718053709715605
        }
      ]
    },
    {
      "id": "benchmark-08-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "08",
      "name": "Kodak 08",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.160893689841032,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.320517283389668,
          "ssim": 0.31660470366477966
        },
        "ZS-N2N": {
          "psnr": 23.11645668759018,
          "ssim": 0.6645403504371643
        },
        "Gaussian blur": {
          "psnr": 21.24722436636594,
          "ssim": 0.5643339157104492
        },
        "Median": {
          "psnr": 19.152616707745555,
          "ssim": 0.45818212628364563
        },
        "Non-local means": {
          "psnr": 22.077435876314006,
          "ssim": 0.641069233417511
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.320517283389668,
          "ssim": 0.31660470366477966,
          "loss": null,
          "seconds": 0.014002816751599312
        },
        {
          "step": 25,
          "psnr": 18.4821411061299,
          "ssim": 0.4784243106842041,
          "loss": 0.03406427055597305,
          "seconds": 0.20537028647959232
        },
        {
          "step": 100,
          "psnr": 22.15767036417565,
          "ssim": 0.6182375550270081,
          "loss": 0.028846947476267815,
          "seconds": 0.7615440059453249
        },
        {
          "step": 250,
          "psnr": 22.34173352179195,
          "ssim": 0.6282415986061096,
          "loss": 0.028493016958236694,
          "seconds": 1.8046063659712672
        },
        {
          "step": 500,
          "psnr": 22.746908123098248,
          "ssim": 0.645334780216217,
          "loss": 0.027964817360043526,
          "seconds": 3.5688590239733458
        },
        {
          "step": 1000,
          "psnr": 23.031551358571328,
          "ssim": 0.6596211791038513,
          "loss": 0.027468301355838776,
          "seconds": 7.036037475802004
        },
        {
          "step": 1500,
          "psnr": 23.125083463868638,
          "ssim": 0.6637678146362305,
          "loss": 0.027204738929867744,
          "seconds": 10.559571064077318
        },
        {
          "step": 2000,
          "psnr": 23.11645668759018,
          "ssim": 0.6645403504371643,
          "loss": 0.02701430767774582,
          "seconds": 14.160611767321825
        }
      ]
    },
    {
      "id": "benchmark-08-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "08",
      "name": "Kodak 08",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.207520842552185,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.294845220571485,
          "ssim": 0.46856364607810974
        },
        "ZS-N2N": {
          "psnr": 26.03221649110338,
          "ssim": 0.7750638127326965
        },
        "Gaussian blur": {
          "psnr": 23.042257083553437,
          "ssim": 0.6659653782844543
        },
        "Median": {
          "psnr": 21.72334672687127,
          "ssim": 0.5844840407371521
        },
        "Non-local means": {
          "psnr": 24.728972714890347,
          "ssim": 0.7488234043121338
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 17.294845220571485,
          "ssim": 0.46856364607810974,
          "loss": null,
          "seconds": 0.01713803131133318
        },
        {
          "step": 25,
          "psnr": 20.237735604069343,
          "ssim": 0.558502733707428,
          "loss": 0.016307994723320007,
          "seconds": 0.16717689111828804
        },
        {
          "step": 100,
          "psnr": 24.5177218158908,
          "ssim": 0.7097439169883728,
          "loss": 0.012753437273204327,
          "seconds": 0.6948926663026214
        },
        {
          "step": 250,
          "psnr": 24.747248110563312,
          "ssim": 0.7180230021476746,
          "loss": 0.01257181353867054,
          "seconds": 1.7969796229153872
        },
        {
          "step": 500,
          "psnr": 25.12593355183352,
          "ssim": 0.7341273427009583,
          "loss": 0.012300095520913601,
          "seconds": 3.5884289257228374
        },
        {
          "step": 1000,
          "psnr": 25.8104993379365,
          "ssim": 0.7656981348991394,
          "loss": 0.01187688298523426,
          "seconds": 7.178910266608
        },
        {
          "step": 1500,
          "psnr": 25.950740907992827,
          "ssim": 0.7716426849365234,
          "loss": 0.011739720590412617,
          "seconds": 10.6892308909446
        },
        {
          "step": 2000,
          "psnr": 26.03221649110338,
          "ssim": 0.7750638127326965,
          "loss": 0.011631675995886326,
          "seconds": 14.207252062857151
        }
      ]
    },
    {
      "id": "benchmark-08-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "08",
      "name": "Kodak 08",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 10.96688142977655,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.320214928001867,
          "ssim": 0.5787902474403381
        },
        "ZS-N2N": {
          "psnr": 28.126438314628878,
          "ssim": 0.8353909850120544
        },
        "Gaussian blur": {
          "psnr": 23.890044106818724,
          "ssim": 0.7247342467308044
        },
        "Median": {
          "psnr": 23.1322757816006,
          "ssim": 0.6598028540611267
        },
        "Non-local means": {
          "psnr": 26.630804983675105,
          "ssim": 0.8082094192504883
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.320214928001867,
          "ssim": 0.5787902474403381,
          "loss": null,
          "seconds": 0.016636665910482407
        },
        {
          "step": 25,
          "psnr": 22.033503245230524,
          "ssim": 0.6277444958686829,
          "loss": 0.009451515972614288,
          "seconds": 0.19515685737133026
        },
        {
          "step": 100,
          "psnr": 26.381311848720234,
          "ssim": 0.7672970294952393,
          "loss": 0.007116407621651888,
          "seconds": 0.7489752797409892
        },
        {
          "step": 250,
          "psnr": 26.860363182724008,
          "ssim": 0.7833771705627441,
          "loss": 0.006925235502421856,
          "seconds": 1.8537521716207266
        },
        {
          "step": 500,
          "psnr": 27.25073643083666,
          "ssim": 0.7959284782409668,
          "loss": 0.006781776435673237,
          "seconds": 3.6518393913283944
        },
        {
          "step": 1000,
          "psnr": 27.86660364855534,
          "ssim": 0.8230473399162292,
          "loss": 0.006582311354577541,
          "seconds": 6.6522084809839725
        },
        {
          "step": 1500,
          "psnr": 28.047679209631337,
          "ssim": 0.8300619721412659,
          "loss": 0.006471056025475264,
          "seconds": 8.732189264148474
        },
        {
          "step": 2000,
          "psnr": 28.126438314628878,
          "ssim": 0.8353909850120544,
          "loss": 0.0063979062251746655,
          "seconds": 10.966628577560186
        }
      ]
    },
    {
      "id": "benchmark-09-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "09",
      "name": "Kodak 09",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.656333883292973,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.11098087103065,
          "ssim": 0.5901567935943604
        },
        "ZS-N2N": {
          "psnr": 35.32842599167007,
          "ssim": 0.8840158581733704
        },
        "Gaussian blur": {
          "psnr": 30.604816246041764,
          "ssim": 0.8460564017295837
        },
        "Median": {
          "psnr": 31.244968065453737,
          "ssim": 0.7977712750434875
        },
        "Non-local means": {
          "psnr": 36.32298202163108,
          "ssim": 0.9227864146232605
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.11098087103065,
          "ssim": 0.5901567935943604,
          "loss": null,
          "seconds": 0.01764717884361744
        },
        {
          "step": 25,
          "psnr": 27.696499706626604,
          "ssim": 0.6011082530021667,
          "loss": 0.0019101070938631892,
          "seconds": 0.1714916368946433
        },
        {
          "step": 100,
          "psnr": 29.663571360187113,
          "ssim": 0.6596598625183105,
          "loss": 0.001505689462646842,
          "seconds": 0.6213770238682628
        },
        {
          "step": 250,
          "psnr": 32.990692483080856,
          "ssim": 0.7985692024230957,
          "loss": 0.0012385001173242927,
          "seconds": 1.771051025018096
        },
        {
          "step": 500,
          "psnr": 34.009418871261474,
          "ssim": 0.8361899256706238,
          "loss": 0.0011841726955026388,
          "seconds": 3.6500940462574363
        },
        {
          "step": 1000,
          "psnr": 34.64889774331283,
          "ssim": 0.8582345843315125,
          "loss": 0.0011347751133143902,
          "seconds": 7.3235853891819715
        },
        {
          "step": 1500,
          "psnr": 35.02584193398602,
          "ssim": 0.8716027140617371,
          "loss": 0.0011096259113401175,
          "seconds": 10.988462246023118
        },
        {
          "step": 2000,
          "psnr": 35.32842599167007,
          "ssim": 0.8840158581733704,
          "loss": 0.001090001198463142,
          "seconds": 14.655584229156375
        }
      ]
    },
    {
      "id": "benchmark-09-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "09",
      "name": "Kodak 09",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.248240444809198,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.230078771974952,
          "ssim": 0.2811395227909088
        },
        "ZS-N2N": {
          "psnr": 30.939851619696736,
          "ssim": 0.7684907913208008
        },
        "Gaussian blur": {
          "psnr": 27.754226010240615,
          "ssim": 0.6393534541130066
        },
        "Median": {
          "psnr": 26.431287349379772,
          "ssim": 0.532313883304596
        },
        "Non-local means": {
          "psnr": 32.188701987641444,
          "ssim": 0.8614987730979919
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.230078771974952,
          "ssim": 0.2811395227909088,
          "loss": null,
          "seconds": 0.02675799746066332
        },
        {
          "step": 25,
          "psnr": 21.48603097456377,
          "ssim": 0.32343360781669617,
          "loss": 0.008767246268689632,
          "seconds": 0.2087728539481759
        },
        {
          "step": 100,
          "psnr": 27.58652492171411,
          "ssim": 0.5787765979766846,
          "loss": 0.006203663535416126,
          "seconds": 0.7191152516752481
        },
        {
          "step": 250,
          "psnr": 28.733363168542752,
          "ssim": 0.6413689851760864,
          "loss": 0.005920687224715948,
          "seconds": 1.7107630129903555
        },
        {
          "step": 500,
          "psnr": 29.54473759589899,
          "ssim": 0.6903730034828186,
          "loss": 0.005733137018978596,
          "seconds": 3.535975830629468
        },
        {
          "step": 1000,
          "psnr": 30.462419222177836,
          "ssim": 0.7440757751464844,
          "loss": 0.00553938839584589,
          "seconds": 7.146921729668975
        },
        {
          "step": 1500,
          "psnr": 30.7477155588669,
          "ssim": 0.7593652606010437,
          "loss": 0.005481482483446598,
          "seconds": 10.663385150954127
        },
        {
          "step": 2000,
          "psnr": 30.939851619696736,
          "ssim": 0.7684907913208008,
          "loss": 0.005433209706097841,
          "seconds": 14.24793297983706
        }
      ]
    },
    {
      "id": "benchmark-09-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "09",
      "name": "Kodak 09",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 10.920703795738518,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.629420295873498,
          "ssim": 0.14355027675628662
        },
        "ZS-N2N": {
          "psnr": 26.50323747971236,
          "ssim": 0.5942335724830627
        },
        "Gaussian blur": {
          "psnr": 23.64489868020621,
          "ssim": 0.4099353849887848
        },
        "Median": {
          "psnr": 21.40161741908111,
          "ssim": 0.3046761751174927
        },
        "Non-local means": {
          "psnr": 27.546531981934717,
          "ssim": 0.7547125220298767
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.629420295873498,
          "ssim": 0.14355027675628662,
          "loss": null,
          "seconds": 0.020736735314130783
        },
        {
          "step": 25,
          "psnr": 18.564749778115473,
          "ssim": 0.22524333000183105,
          "loss": 0.025556519627571106,
          "seconds": 0.20733582321554422
        },
        {
          "step": 100,
          "psnr": 24.413865405217177,
          "ssim": 0.4580884873867035,
          "loss": 0.020268041640520096,
          "seconds": 0.7752369539812207
        },
        {
          "step": 250,
          "psnr": 24.757524382269086,
          "ssim": 0.48877620697021484,
          "loss": 0.019783489406108856,
          "seconds": 1.8825104497373104
        },
        {
          "step": 500,
          "psnr": 25.623959853637047,
          "ssim": 0.5454580187797546,
          "loss": 0.01921522431075573,
          "seconds": 3.677484397776425
        },
        {
          "step": 1000,
          "psnr": 26.275267846858394,
          "ssim": 0.583078920841217,
          "loss": 0.018808890134096146,
          "seconds": 6.407727399840951
        },
        {
          "step": 1500,
          "psnr": 26.448237669844463,
          "ssim": 0.5914241075515747,
          "loss": 0.018677586689591408,
          "seconds": 8.247593718580902
        },
        {
          "step": 2000,
          "psnr": 26.50323747971236,
          "ssim": 0.5942335724830627,
          "loss": 0.018577344715595245,
          "seconds": 10.920482017099857
        }
      ]
    },
    {
      "id": "benchmark-09-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "09",
      "name": "Kodak 09",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.508565409108996,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.08696507093886,
          "ssim": 0.12872974574565887
        },
        "ZS-N2N": {
          "psnr": 25.97070854407108,
          "ssim": 0.5500186085700989
        },
        "Gaussian blur": {
          "psnr": 22.491334406390315,
          "ssim": 0.3767983019351959
        },
        "Median": {
          "psnr": 19.975243720559487,
          "ssim": 0.2740051746368408
        },
        "Non-local means": {
          "psnr": 26.051885605482013,
          "ssim": 0.7191057801246643
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.08696507093886,
          "ssim": 0.12872974574565887,
          "loss": null,
          "seconds": 0.01710275001823902
        },
        {
          "step": 25,
          "psnr": 18.24570047156667,
          "ssim": 0.22659124433994293,
          "loss": 0.03429790586233139,
          "seconds": 0.19705176260322332
        },
        {
          "step": 100,
          "psnr": 23.845610966558397,
          "ssim": 0.43390321731567383,
          "loss": 0.028320839628577232,
          "seconds": 0.7569801155477762
        },
        {
          "step": 250,
          "psnr": 24.585577561249753,
          "ssim": 0.46940359473228455,
          "loss": 0.027621645480394363,
          "seconds": 1.8445067685097456
        },
        {
          "step": 500,
          "psnr": 25.465163479528798,
          "ssim": 0.5169312953948975,
          "loss": 0.026982516050338745,
          "seconds": 3.8009696723893285
        },
        {
          "step": 1000,
          "psnr": 25.882397963288703,
          "ssim": 0.5392785668373108,
          "loss": 0.02655404433608055,
          "seconds": 7.3949721567332745
        },
        {
          "step": 1500,
          "psnr": 26.009911348578814,
          "ssim": 0.5448429584503174,
          "loss": 0.026390617713332176,
          "seconds": 10.973615244030952
        },
        {
          "step": 2000,
          "psnr": 25.97070854407108,
          "ssim": 0.5500186085700989,
          "loss": 0.02629750780761242,
          "seconds": 14.508299973793328
        }
      ]
    },
    {
      "id": "benchmark-09-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "09",
      "name": "Kodak 09",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.158353082835674,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.11082650149891,
          "ssim": 0.21105241775512695
        },
        "ZS-N2N": {
          "psnr": 28.95336955239399,
          "ssim": 0.6909074187278748
        },
        "Gaussian blur": {
          "psnr": 25.74278346357203,
          "ssim": 0.5357678532600403
        },
        "Median": {
          "psnr": 23.73357573660806,
          "ssim": 0.42114314436912537
        },
        "Non-local means": {
          "psnr": 28.81609420244284,
          "ssim": 0.7358238697052002
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 17.11082650149891,
          "ssim": 0.21105241775512695,
          "loss": null,
          "seconds": 0.016493425704538822
        },
        {
          "step": 25,
          "psnr": 19.74267566729339,
          "ssim": 0.2763742506504059,
          "loss": 0.01602429524064064,
          "seconds": 0.1968164760619402
        },
        {
          "step": 100,
          "psnr": 26.229708078545393,
          "ssim": 0.533875048160553,
          "loss": 0.01190864760428667,
          "seconds": 0.7360541867092252
        },
        {
          "step": 250,
          "psnr": 27.047405794410277,
          "ssim": 0.5791667103767395,
          "loss": 0.011550857685506344,
          "seconds": 1.8042283859103918
        },
        {
          "step": 500,
          "psnr": 27.76679782381381,
          "ssim": 0.6269099116325378,
          "loss": 0.011148092336952686,
          "seconds": 3.5402533868327737
        },
        {
          "step": 1000,
          "psnr": 28.65640070659058,
          "ssim": 0.6688048243522644,
          "loss": 0.010907328687608242,
          "seconds": 7.043060654774308
        },
        {
          "step": 1500,
          "psnr": 28.89131312832021,
          "ssim": 0.6836104989051819,
          "loss": 0.01081131026148796,
          "seconds": 10.567292515188456
        },
        {
          "step": 2000,
          "psnr": 28.95336955239399,
          "ssim": 0.6909074187278748,
          "loss": 0.010747386142611504,
          "seconds": 14.15807927120477
        }
      ]
    },
    {
      "id": "benchmark-09-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "09",
      "name": "Kodak 09",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.536400605924428,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.109633094524728,
          "ssim": 0.2941974103450775
        },
        "ZS-N2N": {
          "psnr": 30.95649125187918,
          "ssim": 0.7690989971160889
        },
        "Gaussian blur": {
          "psnr": 27.725250627208517,
          "ssim": 0.6505869030952454
        },
        "Median": {
          "psnr": 26.352680925926176,
          "ssim": 0.5450692772865295
        },
        "Non-local means": {
          "psnr": 31.079383900633854,
          "ssim": 0.8190295100212097
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.109633094524728,
          "ssim": 0.2941974103450775,
          "loss": null,
          "seconds": 0.012269754894077778
        },
        {
          "step": 25,
          "psnr": 21.49797482134522,
          "ssim": 0.3401714265346527,
          "loss": 0.008969052694737911,
          "seconds": 0.13876189570873976
        },
        {
          "step": 100,
          "psnr": 27.5236987389055,
          "ssim": 0.5874509811401367,
          "loss": 0.0063615418039262295,
          "seconds": 0.46484721917659044
        },
        {
          "step": 250,
          "psnr": 28.93805954182129,
          "ssim": 0.6600314974784851,
          "loss": 0.006044148467481136,
          "seconds": 1.0778484670445323
        },
        {
          "step": 500,
          "psnr": 29.8047090542823,
          "ssim": 0.7063398957252502,
          "loss": 0.005835154093801975,
          "seconds": 2.2740596691146493
        },
        {
          "step": 1000,
          "psnr": 30.511440428279183,
          "ssim": 0.7457820773124695,
          "loss": 0.005683853290975094,
          "seconds": 5.424857720732689
        },
        {
          "step": 1500,
          "psnr": 30.794908550860036,
          "ssim": 0.7600560188293457,
          "loss": 0.005621022079139948,
          "seconds": 8.966205698437989
        },
        {
          "step": 2000,
          "psnr": 30.95649125187918,
          "ssim": 0.7690989971160889,
          "loss": 0.005574040114879608,
          "seconds": 12.536117087118328
        }
      ]
    },
    {
      "id": "benchmark-10-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "10",
      "name": "Kodak 10",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.198538462631404,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.107023486630943,
          "ssim": 0.5421817898750305
        },
        "ZS-N2N": {
          "psnr": 36.26568516584751,
          "ssim": 0.8863433003425598
        },
        "Gaussian blur": {
          "psnr": 34.23177415724225,
          "ssim": 0.851645290851593
        },
        "Median": {
          "psnr": 33.12800198448922,
          "ssim": 0.7930828928947449
        },
        "Non-local means": {
          "psnr": 36.65537792518846,
          "ssim": 0.8965309262275696
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.107023486630943,
          "ssim": 0.5421817898750305,
          "loss": null,
          "seconds": 0.025019505061209202
        },
        {
          "step": 25,
          "psnr": 27.983916305985478,
          "ssim": 0.55438232421875,
          "loss": 0.001809502486139536,
          "seconds": 0.2239881493151188
        },
        {
          "step": 100,
          "psnr": 31.212589088451217,
          "ssim": 0.6954646110534668,
          "loss": 0.0013181769754737616,
          "seconds": 0.7928323242813349
        },
        {
          "step": 250,
          "psnr": 34.62978620439343,
          "ssim": 0.8354673385620117,
          "loss": 0.001116465195082128,
          "seconds": 1.8844083985313773
        },
        {
          "step": 500,
          "psnr": 35.46699404602714,
          "ssim": 0.8620750904083252,
          "loss": 0.0010688870679587126,
          "seconds": 3.6747043868526816
        },
        {
          "step": 1000,
          "psnr": 35.99149132833575,
          "ssim": 0.8785125613212585,
          "loss": 0.0010400100145488977,
          "seconds": 7.063179818913341
        },
        {
          "step": 1500,
          "psnr": 36.16754558294076,
          "ssim": 0.8826959133148193,
          "loss": 0.0010301405563950539,
          "seconds": 9.636180829256773
        },
        {
          "step": 2000,
          "psnr": 36.26568516584751,
          "ssim": 0.8863433003425598,
          "loss": 0.0010244566947221756,
          "seconds": 13.198263069614768
        }
      ]
    },
    {
      "id": "benchmark-10-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "10",
      "name": "Kodak 10",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.893643523566425,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.155486663390437,
          "ssim": 0.19872204959392548
        },
        "ZS-N2N": {
          "psnr": 31.387569337779617,
          "ssim": 0.73787522315979
        },
        "Gaussian blur": {
          "psnr": 29.272850397421234,
          "ssim": 0.6144737601280212
        },
        "Median": {
          "psnr": 27.25123256013047,
          "ssim": 0.49498915672302246
        },
        "Non-local means": {
          "psnr": 32.73767810275716,
          "ssim": 0.8109520077705383
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.155486663390437,
          "ssim": 0.19872204959392548,
          "loss": null,
          "seconds": 0.02202104777097702
        },
        {
          "step": 25,
          "psnr": 21.99576377293216,
          "ssim": 0.2563471794128418,
          "loss": 0.008359494619071484,
          "seconds": 0.18826764356344938
        },
        {
          "step": 100,
          "psnr": 29.11463667064687,
          "ssim": 0.6114365458488464,
          "loss": 0.005891203880310059,
          "seconds": 0.6374004548415542
        },
        {
          "step": 250,
          "psnr": 30.440951450767436,
          "ssim": 0.6866838335990906,
          "loss": 0.005696119740605354,
          "seconds": 1.5193280056118965
        },
        {
          "step": 500,
          "psnr": 30.884317085606646,
          "ssim": 0.7104156613349915,
          "loss": 0.005591805092990398,
          "seconds": 2.9732662634924054
        },
        {
          "step": 1000,
          "psnr": 31.172819907876125,
          "ssim": 0.7260396480560303,
          "loss": 0.00552411749958992,
          "seconds": 5.90265894588083
        },
        {
          "step": 1500,
          "psnr": 31.2908590101852,
          "ssim": 0.7317419052124023,
          "loss": 0.005495973397046328,
          "seconds": 9.342058696784079
        },
        {
          "step": 2000,
          "psnr": 31.387569337779617,
          "ssim": 0.73787522315979,
          "loss": 0.005472710356116295,
          "seconds": 12.893219767138362
        }
      ]
    },
    {
      "id": "benchmark-10-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "10",
      "name": "Kodak 10",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.725599708035588,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.294250501665914,
          "ssim": 0.07331541925668716
        },
        "ZS-N2N": {
          "psnr": 27.669545506043708,
          "ssim": 0.5843206644058228
        },
        "Gaussian blur": {
          "psnr": 24.044110669633014,
          "ssim": 0.3442355692386627
        },
        "Median": {
          "psnr": 21.72399005430103,
          "ssim": 0.2410760372877121
        },
        "Non-local means": {
          "psnr": 29.252854244118133,
          "ssim": 0.703292191028595
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.294250501665914,
          "ssim": 0.07331541925668716,
          "loss": null,
          "seconds": 0.012207966297864914
        },
        {
          "step": 25,
          "psnr": 19.041879291839617,
          "ssim": 0.15782062709331512,
          "loss": 0.026059886440634727,
          "seconds": 0.13813000824302435
        },
        {
          "step": 100,
          "psnr": 26.847374301647953,
          "ssim": 0.541562020778656,
          "loss": 0.0206130463629961,
          "seconds": 0.46125378366559744
        },
        {
          "step": 250,
          "psnr": 27.19517542484377,
          "ssim": 0.5625062584877014,
          "loss": 0.020356249064207077,
          "seconds": 1.3397063603624701
        },
        {
          "step": 500,
          "psnr": 27.215504080996283,
          "ssim": 0.5775671601295471,
          "loss": 0.02031920664012432,
          "seconds": 3.1471356032416224
        },
        {
          "step": 1000,
          "psnr": 27.644581640545077,
          "ssim": 0.5850105881690979,
          "loss": 0.020003050565719604,
          "seconds": 6.698298534378409
        },
        {
          "step": 1500,
          "psnr": 27.703422906707324,
          "ssim": 0.5863116383552551,
          "loss": 0.01992875710129738,
          "seconds": 10.291716673411429
        },
        {
          "step": 2000,
          "psnr": 27.669545506043708,
          "ssim": 0.5843206644058228,
          "loss": 0.01987220160663128,
          "seconds": 13.72532710712403
        }
      ]
    },
    {
      "id": "benchmark-10-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "10",
      "name": "Kodak 10",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.069544695317745,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.017923849507326,
          "ssim": 0.06238124147057533
        },
        "ZS-N2N": {
          "psnr": 27.178453662671686,
          "ssim": 0.5482574105262756
        },
        "Gaussian blur": {
          "psnr": 22.844090974553012,
          "ssim": 0.2953096330165863
        },
        "Median": {
          "psnr": 20.16051004347934,
          "ssim": 0.19323603808879852
        },
        "Non-local means": {
          "psnr": 28.40597347511666,
          "ssim": 0.6785922050476074
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.017923849507326,
          "ssim": 0.06238124147057533,
          "loss": null,
          "seconds": 0.017458191141486168
        },
        {
          "step": 25,
          "psnr": 18.887448546780284,
          "ssim": 0.15687327086925507,
          "loss": 0.03296457231044769,
          "seconds": 0.19599210564047098
        },
        {
          "step": 100,
          "psnr": 26.483095227278493,
          "ssim": 0.512362003326416,
          "loss": 0.02706211246550083,
          "seconds": 0.7455072421580553
        },
        {
          "step": 250,
          "psnr": 26.79589179757805,
          "ssim": 0.5313399434089661,
          "loss": 0.026963502168655396,
          "seconds": 1.79467289801687
        },
        {
          "step": 500,
          "psnr": 27.08922917066711,
          "ssim": 0.5523759126663208,
          "loss": 0.026729809120297432,
          "seconds": 3.514735223725438
        },
        {
          "step": 1000,
          "psnr": 26.91268089748359,
          "ssim": 0.553189754486084,
          "loss": 0.026585441082715988,
          "seconds": 7.0878641633316875
        },
        {
          "step": 1500,
          "psnr": 27.228712120232892,
          "ssim": 0.5548862218856812,
          "loss": 0.02640165202319622,
          "seconds": 10.50352911092341
        },
        {
          "step": 2000,
          "psnr": 27.178453662671686,
          "ssim": 0.5482574105262756,
          "loss": 0.026326000690460205,
          "seconds": 14.069263114593923
        }
      ]
    },
    {
      "id": "benchmark-10-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "10",
      "name": "Kodak 10",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.366726179607213,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 16.997350110864097,
          "ssim": 0.12334996461868286
        },
        "ZS-N2N": {
          "psnr": 29.661817095416332,
          "ssim": 0.6634239554405212
        },
        "Gaussian blur": {
          "psnr": 26.585161503581297,
          "ssim": 0.4707827568054199
        },
        "Median": {
          "psnr": 24.227668848525227,
          "ssim": 0.34559521079063416
        },
        "Non-local means": {
          "psnr": 30.53678422105755,
          "ssim": 0.7475821375846863
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 16.997350110864097,
          "ssim": 0.12334996461868286,
          "loss": null,
          "seconds": 0.016495388001203537
        },
        {
          "step": 25,
          "psnr": 19.984671945621777,
          "ssim": 0.18908949196338654,
          "loss": 0.015481344424188137,
          "seconds": 0.19535409100353718
        },
        {
          "step": 100,
          "psnr": 28.31830707993848,
          "ssim": 0.5842151045799255,
          "loss": 0.011324708350002766,
          "seconds": 0.7527921181172132
        },
        {
          "step": 250,
          "psnr": 28.85228083019745,
          "ssim": 0.6227301955223083,
          "loss": 0.01116531528532505,
          "seconds": 1.860454379580915
        },
        {
          "step": 500,
          "psnr": 29.23522025313874,
          "ssim": 0.6444312334060669,
          "loss": 0.011010196059942245,
          "seconds": 3.663218904286623
        },
        {
          "step": 1000,
          "psnr": 29.560475137283685,
          "ssim": 0.6586142182350159,
          "loss": 0.010893946513533592,
          "seconds": 7.262172643095255
        },
        {
          "step": 1500,
          "psnr": 29.66000509927788,
          "ssim": 0.6628975868225098,
          "loss": 0.010847783647477627,
          "seconds": 10.825125926174223
        },
        {
          "step": 2000,
          "psnr": 29.661817095416332,
          "ssim": 0.6634239554405212,
          "loss": 0.01081436313688755,
          "seconds": 14.366417586803436
        }
      ]
    },
    {
      "id": "benchmark-10-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "10",
      "name": "Kodak 10",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.778489464893937,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 19.996780914149156,
          "ssim": 0.19812269508838654
        },
        "ZS-N2N": {
          "psnr": 31.408196222848773,
          "ssim": 0.7308688163757324
        },
        "Gaussian blur": {
          "psnr": 29.12481447982661,
          "ssim": 0.6062703728675842
        },
        "Median": {
          "psnr": 27.026587326614397,
          "ssim": 0.48351457715034485
        },
        "Non-local means": {
          "psnr": 32.27542590312285,
          "ssim": 0.7957854866981506
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 19.996780914149156,
          "ssim": 0.19812269508838654,
          "loss": null,
          "seconds": 0.01667861919850111
        },
        {
          "step": 25,
          "psnr": 21.844008555204066,
          "ssim": 0.2535566985607147,
          "loss": 0.008659392595291138,
          "seconds": 0.16905223485082388
        },
        {
          "step": 100,
          "psnr": 29.052051692179987,
          "ssim": 0.6033343076705933,
          "loss": 0.006076361984014511,
          "seconds": 0.7164172809571028
        },
        {
          "step": 250,
          "psnr": 30.377047452852295,
          "ssim": 0.6806433796882629,
          "loss": 0.005875252652913332,
          "seconds": 1.7811924694105983
        },
        {
          "step": 500,
          "psnr": 30.900502901068272,
          "ssim": 0.7049310803413391,
          "loss": 0.005782050546258688,
          "seconds": 3.5445021335035563
        },
        {
          "step": 1000,
          "psnr": 31.214211327190867,
          "ssim": 0.7203329205513,
          "loss": 0.005711828358471394,
          "seconds": 7.110490114428103
        },
        {
          "step": 1500,
          "psnr": 31.331250955157948,
          "ssim": 0.7264015078544617,
          "loss": 0.005684983916580677,
          "seconds": 10.686639042571187
        },
        {
          "step": 2000,
          "psnr": 31.408196222848773,
          "ssim": 0.7308688163757324,
          "loss": 0.0056595830246806145,
          "seconds": 13.778209797106683
        }
      ]
    },
    {
      "id": "benchmark-11-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "11",
      "name": "Kodak 11",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.23956928215921,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.164433853158464,
          "ssim": 0.8162533640861511
        },
        "ZS-N2N": {
          "psnr": 31.723396649759454,
          "ssim": 0.9261816143989563
        },
        "Gaussian blur": {
          "psnr": 25.188558163074735,
          "ssim": 0.7883517146110535
        },
        "Median": {
          "psnr": 25.00140177728097,
          "ssim": 0.7607784271240234
        },
        "Non-local means": {
          "psnr": 30.53829311407484,
          "ssim": 0.8627079129219055
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.164433853158464,
          "ssim": 0.8162533640861511,
          "loss": null,
          "seconds": 0.02320205420255661
        },
        {
          "step": 25,
          "psnr": 28.265504503894164,
          "ssim": 0.8239378929138184,
          "loss": 0.00343343336135149,
          "seconds": 0.16146885324269533
        },
        {
          "step": 100,
          "psnr": 29.60331794804982,
          "ssim": 0.8598459362983704,
          "loss": 0.002943412633612752,
          "seconds": 0.5960932485759258
        },
        {
          "step": 250,
          "psnr": 31.889485369762443,
          "ssim": 0.9198159575462341,
          "loss": 0.0026993551291525364,
          "seconds": 1.5604022862389684
        },
        {
          "step": 500,
          "psnr": 32.08861027103169,
          "ssim": 0.9241059422492981,
          "loss": 0.0026409123092889786,
          "seconds": 3.171757479198277
        },
        {
          "step": 1000,
          "psnr": 32.02440051056841,
          "ssim": 0.9256685376167297,
          "loss": 0.0025874690618366003,
          "seconds": 6.353444256819785
        },
        {
          "step": 1500,
          "psnr": 31.890677591771073,
          "ssim": 0.9260160326957703,
          "loss": 0.002550062257796526,
          "seconds": 9.356677986681461
        },
        {
          "step": 2000,
          "psnr": 31.723396649759454,
          "ssim": 0.9261816143989563,
          "loss": 0.0025178941432386637,
          "seconds": 12.239329556934536
        }
      ]
    },
    {
      "id": "benchmark-11-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "11",
      "name": "Kodak 11",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.440023043192923,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.427069179658844,
          "ssim": 0.5317411422729492
        },
        "ZS-N2N": {
          "psnr": 27.258936813537126,
          "ssim": 0.8087634444236755
        },
        "Gaussian blur": {
          "psnr": 24.15193086034961,
          "ssim": 0.6969191431999207
        },
        "Median": {
          "psnr": 23.19488282003151,
          "ssim": 0.6213715076446533
        },
        "Non-local means": {
          "psnr": 26.07945398795758,
          "ssim": 0.7287898063659668
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.427069179658844,
          "ssim": 0.5317411422729492,
          "loss": null,
          "seconds": 0.01918893400579691
        },
        {
          "step": 25,
          "psnr": 22.01254104236061,
          "ssim": 0.5899162888526917,
          "loss": 0.009617813862860203,
          "seconds": 0.19744388666003942
        },
        {
          "step": 100,
          "psnr": 26.396478523264314,
          "ssim": 0.7688763737678528,
          "loss": 0.007451124023646116,
          "seconds": 0.7509350907057524
        },
        {
          "step": 250,
          "psnr": 26.6143584886574,
          "ssim": 0.7787609696388245,
          "loss": 0.0073081012815237045,
          "seconds": 1.8627356588840485
        },
        {
          "step": 500,
          "psnr": 26.841128668476593,
          "ssim": 0.7914238572120667,
          "loss": 0.007193261757493019,
          "seconds": 3.674783907830715
        },
        {
          "step": 1000,
          "psnr": 27.18472976968875,
          "ssim": 0.8051984906196594,
          "loss": 0.0070351469330489635,
          "seconds": 7.211943342350423
        },
        {
          "step": 1500,
          "psnr": 27.2529141297383,
          "ssim": 0.8076730370521545,
          "loss": 0.006970432121306658,
          "seconds": 10.849068112671375
        },
        {
          "step": 2000,
          "psnr": 27.258936813537126,
          "ssim": 0.8087634444236755,
          "loss": 0.00691683404147625,
          "seconds": 14.439717574045062
        }
      ]
    },
    {
      "id": "benchmark-11-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "11",
      "name": "Kodak 11",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.25137094501406,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.951576069396694,
          "ssim": 0.3031226098537445
        },
        "ZS-N2N": {
          "psnr": 23.0660175353905,
          "ssim": 0.6373410224914551
        },
        "Gaussian blur": {
          "psnr": 21.787907403046592,
          "ssim": 0.5414384007453918
        },
        "Median": {
          "psnr": 20.13750998601428,
          "ssim": 0.4415963590145111
        },
        "Non-local means": {
          "psnr": 22.63694229860553,
          "ssim": 0.5579788088798523
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.951576069396694,
          "ssim": 0.3031226098537445,
          "loss": null,
          "seconds": 0.012158005498349667
        },
        {
          "step": 25,
          "psnr": 19.21263420944181,
          "ssim": 0.4543516933917999,
          "loss": 0.023894984275102615,
          "seconds": 0.19557330664247274
        },
        {
          "step": 100,
          "psnr": 22.53196318296084,
          "ssim": 0.605955183506012,
          "loss": 0.02026687189936638,
          "seconds": 0.75639543030411
        },
        {
          "step": 250,
          "psnr": 22.678775695381344,
          "ssim": 0.6187422275543213,
          "loss": 0.019975805655121803,
          "seconds": 1.847275490872562
        },
        {
          "step": 500,
          "psnr": 22.791176147235106,
          "ssim": 0.6278706192970276,
          "loss": 0.019757673144340515,
          "seconds": 3.707813687622547
        },
        {
          "step": 1000,
          "psnr": 22.92474064069676,
          "ssim": 0.6351402997970581,
          "loss": 0.01945972628891468,
          "seconds": 7.284438767470419
        },
        {
          "step": 1500,
          "psnr": 23.070631464948306,
          "ssim": 0.6383803486824036,
          "loss": 0.019315913319587708,
          "seconds": 10.69776195473969
        },
        {
          "step": 2000,
          "psnr": 23.0660175353905,
          "ssim": 0.6373410224914551,
          "loss": 0.01916680857539177,
          "seconds": 14.251081380993128
        }
      ]
    },
    {
      "id": "benchmark-11-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "11",
      "name": "Kodak 11",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.233864238485694,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.719948795445239,
          "ssim": 0.3230229914188385
        },
        "ZS-N2N": {
          "psnr": 23.432019947617615,
          "ssim": 0.6647658348083496
        },
        "Gaussian blur": {
          "psnr": 22.078350551429846,
          "ssim": 0.5810624957084656
        },
        "Median": {
          "psnr": 19.89647208080076,
          "ssim": 0.45013925433158875
        },
        "Non-local means": {
          "psnr": 21.536175520232028,
          "ssim": 0.5754005312919617
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.719948795445239,
          "ssim": 0.3230229914188385,
          "loss": null,
          "seconds": 0.01750805601477623
        },
        {
          "step": 25,
          "psnr": 19.48782714250858,
          "ssim": 0.4943453371524811,
          "loss": 0.02523527853190899,
          "seconds": 0.20008088927716017
        },
        {
          "step": 100,
          "psnr": 22.784568162124586,
          "ssim": 0.6369079947471619,
          "loss": 0.021721087396144867,
          "seconds": 0.7496369769796729
        },
        {
          "step": 250,
          "psnr": 22.99034783153877,
          "ssim": 0.6464247107505798,
          "loss": 0.02149374410510063,
          "seconds": 1.8307359078899026
        },
        {
          "step": 500,
          "psnr": 23.184311199356614,
          "ssim": 0.6578792929649353,
          "loss": 0.021179620176553726,
          "seconds": 3.633625978603959
        },
        {
          "step": 1000,
          "psnr": 23.33650687854913,
          "ssim": 0.6657397150993347,
          "loss": 0.020746789872646332,
          "seconds": 7.0273113660514355
        },
        {
          "step": 1500,
          "psnr": 23.428683721681868,
          "ssim": 0.6660465598106384,
          "loss": 0.020540688186883926,
          "seconds": 10.637949329800904
        },
        {
          "step": 2000,
          "psnr": 23.432019947617615,
          "ssim": 0.6647658348083496,
          "loss": 0.02037925459444523,
          "seconds": 14.233607903122902
        }
      ]
    },
    {
      "id": "benchmark-11-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "11",
      "name": "Kodak 11",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.873771977610886,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 18.678136678005856,
          "ssim": 0.4899619519710541
        },
        "ZS-N2N": {
          "psnr": 26.08769145977822,
          "ssim": 0.7808439135551453
        },
        "Gaussian blur": {
          "psnr": 23.75727327035715,
          "ssim": 0.6827923655509949
        },
        "Median": {
          "psnr": 22.399812881344438,
          "ssim": 0.5932044386863708
        },
        "Non-local means": {
          "psnr": 24.201661597518115,
          "ssim": 0.6902070641517639
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 18.678136678005856,
          "ssim": 0.4899619519710541,
          "loss": null,
          "seconds": 0.014841253869235516
        },
        {
          "step": 25,
          "psnr": 21.254430334038183,
          "ssim": 0.5826687216758728,
          "loss": 0.012703880667686462,
          "seconds": 0.186818715184927
        },
        {
          "step": 100,
          "psnr": 25.37742373817908,
          "ssim": 0.7507920861244202,
          "loss": 0.010185395367443562,
          "seconds": 0.7438051803037524
        },
        {
          "step": 250,
          "psnr": 25.550562689588993,
          "ssim": 0.7571671009063721,
          "loss": 0.010057555511593819,
          "seconds": 1.8526930352672935
        },
        {
          "step": 500,
          "psnr": 25.685939447220647,
          "ssim": 0.7625375390052795,
          "loss": 0.009936481714248657,
          "seconds": 3.56555156968534
        },
        {
          "step": 1000,
          "psnr": 26.029723470112618,
          "ssim": 0.7775877118110657,
          "loss": 0.00970160961151123,
          "seconds": 7.172929607331753
        },
        {
          "step": 1500,
          "psnr": 26.08438852117736,
          "ssim": 0.7802864909172058,
          "loss": 0.009613902308046818,
          "seconds": 9.509204229339957
        },
        {
          "step": 2000,
          "psnr": 26.08769145977822,
          "ssim": 0.7808439135551453,
          "loss": 0.009528087452054024,
          "seconds": 12.873541634529829
        }
      ]
    },
    {
      "id": "benchmark-11-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "11",
      "name": "Kodak 11",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 10.568291272036731,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 21.738951180246442,
          "ssim": 0.6189939975738525
        },
        "ZS-N2N": {
          "psnr": 28.09276230034572,
          "ssim": 0.849445641040802
        },
        "Gaussian blur": {
          "psnr": 24.516500691278473,
          "ssim": 0.7368505597114563
        },
        "Median": {
          "psnr": 23.624772820569724,
          "ssim": 0.6743084788322449
        },
        "Non-local means": {
          "psnr": 25.667492162947546,
          "ssim": 0.7628529667854309
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 21.738951180246442,
          "ssim": 0.6189939975738525,
          "loss": null,
          "seconds": 0.012139486148953438
        },
        {
          "step": 25,
          "psnr": 22.91558340346763,
          "ssim": 0.6581463813781738,
          "loss": 0.007891165092587471,
          "seconds": 0.1391663821414113
        },
        {
          "step": 100,
          "psnr": 27.439911801156555,
          "ssim": 0.8217276930809021,
          "loss": 0.006073135882616043,
          "seconds": 0.47677666787058115
        },
        {
          "step": 250,
          "psnr": 27.590905463651186,
          "ssim": 0.8311402201652527,
          "loss": 0.00596535624936223,
          "seconds": 1.1053699916228652
        },
        {
          "step": 500,
          "psnr": 27.78386279284527,
          "ssim": 0.8360567688941956,
          "loss": 0.005869235377758741,
          "seconds": 2.0577914137393236
        },
        {
          "step": 1000,
          "psnr": 28.054031129734636,
          "ssim": 0.8455014228820801,
          "loss": 0.00573683250695467,
          "seconds": 4.254873680882156
        },
        {
          "step": 1500,
          "psnr": 28.10483470314045,
          "ssim": 0.8481250405311584,
          "loss": 0.005674889776855707,
          "seconds": 6.962471446022391
        },
        {
          "step": 2000,
          "psnr": 28.09276230034572,
          "ssim": 0.849445641040802,
          "loss": 0.005625999998301268,
          "seconds": 10.568032946437597
        }
      ]
    },
    {
      "id": "benchmark-12-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "12",
      "name": "Kodak 12",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 11.130557384341955,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.119707832067334,
          "ssim": 0.6759030222892761
        },
        "ZS-N2N": {
          "psnr": 34.42489351124233,
          "ssim": 0.895950973033905
        },
        "Gaussian blur": {
          "psnr": 29.710625958711695,
          "ssim": 0.7990366816520691
        },
        "Median": {
          "psnr": 29.67555437913331,
          "ssim": 0.7403424382209778
        },
        "Non-local means": {
          "psnr": 33.01569061169383,
          "ssim": 0.8331646919250488
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.119707832067334,
          "ssim": 0.6759030222892761,
          "loss": null,
          "seconds": 0.0198201397433877
        },
        {
          "step": 25,
          "psnr": 27.471484354934187,
          "ssim": 0.67946457862854,
          "loss": 0.002263962524011731,
          "seconds": 0.19955984130501747
        },
        {
          "step": 100,
          "psnr": 29.403813096260652,
          "ssim": 0.7242831587791443,
          "loss": 0.001759669161401689,
          "seconds": 0.656834757886827
        },
        {
          "step": 250,
          "psnr": 32.378283327230974,
          "ssim": 0.8361057639122009,
          "loss": 0.0014862362295389175,
          "seconds": 1.6314780889078975
        },
        {
          "step": 500,
          "psnr": 33.45615612638879,
          "ssim": 0.8689742088317871,
          "loss": 0.0014189513167366385,
          "seconds": 3.1817107694223523
        },
        {
          "step": 1000,
          "psnr": 34.134724924416325,
          "ssim": 0.8878855109214783,
          "loss": 0.0013592952163890004,
          "seconds": 6.235858155414462
        },
        {
          "step": 1500,
          "psnr": 34.32234124507269,
          "ssim": 0.8931425213813782,
          "loss": 0.001340704970061779,
          "seconds": 8.868616200052202
        },
        {
          "step": 2000,
          "psnr": 34.42489351124233,
          "ssim": 0.895950973033905,
          "loss": 0.0013238873798400164,
          "seconds": 11.130390887148678
        }
      ]
    },
    {
      "id": "benchmark-12-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "12",
      "name": "Kodak 12",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.149319776333869,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.27877472342483,
          "ssim": 0.320298433303833
        },
        "ZS-N2N": {
          "psnr": 29.80964835688208,
          "ssim": 0.747373640537262
        },
        "Gaussian blur": {
          "psnr": 27.273984013064066,
          "ssim": 0.6369764804840088
        },
        "Median": {
          "psnr": 25.92542551007182,
          "ssim": 0.5260388851165771
        },
        "Non-local means": {
          "psnr": 29.496968557572878,
          "ssim": 0.6864721179008484
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.27877472342483,
          "ssim": 0.320298433303833,
          "loss": null,
          "seconds": 0.026535925455391407
        },
        {
          "step": 25,
          "psnr": 21.033674723740525,
          "ssim": 0.34989026188850403,
          "loss": 0.009341878816485405,
          "seconds": 0.22757233679294586
        },
        {
          "step": 100,
          "psnr": 26.786558793621932,
          "ssim": 0.6049546599388123,
          "loss": 0.006474615540355444,
          "seconds": 0.7831661207601428
        },
        {
          "step": 250,
          "psnr": 27.985242786247326,
          "ssim": 0.6728608012199402,
          "loss": 0.00626432616263628,
          "seconds": 1.8750802027061582
        },
        {
          "step": 500,
          "psnr": 29.111862079634975,
          "ssim": 0.7176123261451721,
          "loss": 0.005872739478945732,
          "seconds": 3.7659796997904778
        },
        {
          "step": 1000,
          "psnr": 29.622884133081733,
          "ssim": 0.739806592464447,
          "loss": 0.005740156397223473,
          "seconds": 7.362671463750303
        },
        {
          "step": 1500,
          "psnr": 29.72924460376177,
          "ssim": 0.7442047595977783,
          "loss": 0.005699872970581055,
          "seconds": 9.845540008507669
        },
        {
          "step": 2000,
          "psnr": 29.80964835688208,
          "ssim": 0.747373640537262,
          "loss": 0.005662003066390753,
          "seconds": 13.148995130322874
        }
      ]
    },
    {
      "id": "benchmark-12-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "12",
      "name": "Kodak 12",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.26064187195152,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.822462452411926,
          "ssim": 0.15176601707935333
        },
        "ZS-N2N": {
          "psnr": 26.06881434506965,
          "ssim": 0.5800445675849915
        },
        "Gaussian blur": {
          "psnr": 23.484919939921333,
          "ssim": 0.42201700806617737
        },
        "Median": {
          "psnr": 21.280148096902316,
          "ssim": 0.30429044365882874
        },
        "Non-local means": {
          "psnr": 26.902217155786424,
          "ssim": 0.5917754769325256
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.822462452411926,
          "ssim": 0.15176601707935333,
          "loss": null,
          "seconds": 0.02518315427005291
        },
        {
          "step": 25,
          "psnr": 17.919492179994396,
          "ssim": 0.22012929618358612,
          "loss": 0.025608040392398834,
          "seconds": 0.21822228655219078
        },
        {
          "step": 100,
          "psnr": 24.35087218936282,
          "ssim": 0.4869553744792938,
          "loss": 0.01932617649435997,
          "seconds": 0.760376688092947
        },
        {
          "step": 250,
          "psnr": 24.39774465921159,
          "ssim": 0.5067198872566223,
          "loss": 0.01934254914522171,
          "seconds": 1.8351327935233712
        },
        {
          "step": 500,
          "psnr": 25.3297014561443,
          "ssim": 0.5413391590118408,
          "loss": 0.01855562999844551,
          "seconds": 3.641526198014617
        },
        {
          "step": 1000,
          "psnr": 25.879810504529758,
          "ssim": 0.5711451172828674,
          "loss": 0.018174398690462112,
          "seconds": 7.237280665896833
        },
        {
          "step": 1500,
          "psnr": 25.981042915105206,
          "ssim": 0.5775443315505981,
          "loss": 0.01805560104548931,
          "seconds": 10.749903214164078
        },
        {
          "step": 2000,
          "psnr": 26.06881434506965,
          "ssim": 0.5800445675849915,
          "loss": 0.01795748807489872,
          "seconds": 14.260387889109552
        }
      ]
    },
    {
      "id": "benchmark-12-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "12",
      "name": "Kodak 12",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.060203030705452,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 12.332894895566373,
          "ssim": 0.11987560987472534
        },
        "ZS-N2N": {
          "psnr": 25.6125628256883,
          "ssim": 0.5250721573829651
        },
        "Gaussian blur": {
          "psnr": 21.832935295852394,
          "ssim": 0.35786619782447815
        },
        "Median": {
          "psnr": 19.367394270909344,
          "ssim": 0.25046131014823914
        },
        "Non-local means": {
          "psnr": 25.098879396126364,
          "ssim": 0.5688121914863586
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 12.332894895566373,
          "ssim": 0.11987560987472534,
          "loss": null,
          "seconds": 0.020419755950570107
        },
        {
          "step": 25,
          "psnr": 17.86670363270803,
          "ssim": 0.2210729569196701,
          "loss": 0.0404449962079525,
          "seconds": 0.1866861693561077
        },
        {
          "step": 100,
          "psnr": 23.593829226805454,
          "ssim": 0.4423006474971771,
          "loss": 0.033541835844516754,
          "seconds": 0.6090604169294238
        },
        {
          "step": 250,
          "psnr": 24.184289503521388,
          "ssim": 0.4662327766418457,
          "loss": 0.032921794801950455,
          "seconds": 1.2445510225370526
        },
        {
          "step": 500,
          "psnr": 24.923111823644312,
          "ssim": 0.49411246180534363,
          "loss": 0.03230022266507149,
          "seconds": 2.397366442717612
        },
        {
          "step": 1000,
          "psnr": 25.522548909862802,
          "ssim": 0.5194607377052307,
          "loss": 0.03174266219139099,
          "seconds": 5.999127943068743
        },
        {
          "step": 1500,
          "psnr": 25.638135269538758,
          "ssim": 0.5251433253288269,
          "loss": 0.031592171639204025,
          "seconds": 9.587061129510403
        },
        {
          "step": 2000,
          "psnr": 25.6125628256883,
          "ssim": 0.5250721573829651,
          "loss": 0.03147576004266739,
          "seconds": 13.059949452988803
        }
      ]
    },
    {
      "id": "benchmark-12-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "12",
      "name": "Kodak 12",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.066852779127657,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 16.30231214673643,
          "ssim": 0.2059769630432129
        },
        "ZS-N2N": {
          "psnr": 27.83527947074946,
          "ssim": 0.6396534442901611
        },
        "Gaussian blur": {
          "psnr": 24.8616318581876,
          "ssim": 0.5048139095306396
        },
        "Median": {
          "psnr": 22.903327153439875,
          "ssim": 0.3908083140850067
        },
        "Non-local means": {
          "psnr": 27.770306817087707,
          "ssim": 0.6266942024230957
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 16.30231214673643,
          "ssim": 0.2059769630432129,
          "loss": null,
          "seconds": 0.016551352106034756
        },
        {
          "step": 25,
          "psnr": 18.947250179083895,
          "ssim": 0.26909640431404114,
          "loss": 0.019579559564590454,
          "seconds": 0.15806839987635612
        },
        {
          "step": 100,
          "psnr": 25.469899670734023,
          "ssim": 0.5434902310371399,
          "loss": 0.014285537414252758,
          "seconds": 0.6628452679142356
        },
        {
          "step": 250,
          "psnr": 26.314649462739194,
          "ssim": 0.5760005116462708,
          "loss": 0.013822967186570168,
          "seconds": 1.7526852134615183
        },
        {
          "step": 500,
          "psnr": 27.187440752967422,
          "ssim": 0.6124203205108643,
          "loss": 0.013416816480457783,
          "seconds": 3.5415343502536416
        },
        {
          "step": 1000,
          "psnr": 27.698604823056492,
          "ssim": 0.6345992684364319,
          "loss": 0.013177522458136082,
          "seconds": 6.971479654312134
        },
        {
          "step": 1500,
          "psnr": 27.79238658019009,
          "ssim": 0.6380056142807007,
          "loss": 0.013103717938065529,
          "seconds": 10.447872309014201
        },
        {
          "step": 2000,
          "psnr": 27.83527947074946,
          "ssim": 0.6396534442901611,
          "loss": 0.01303618773818016,
          "seconds": 14.06659235432744
        }
      ]
    },
    {
      "id": "benchmark-12-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "12",
      "name": "Kodak 12",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.061004411429167,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 19.300290369750392,
          "ssim": 0.3004072606563568
        },
        "ZS-N2N": {
          "psnr": 29.50188579409042,
          "ssim": 0.7275323271751404
        },
        "Gaussian blur": {
          "psnr": 26.81614424179085,
          "ssim": 0.6186797618865967
        },
        "Median": {
          "psnr": 25.309944236925755,
          "ssim": 0.5084379315376282
        },
        "Non-local means": {
          "psnr": 29.177795333335222,
          "ssim": 0.6867432594299316
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 19.300290369750392,
          "ssim": 0.3004072606563568,
          "loss": null,
          "seconds": 0.012212752364575863
        },
        {
          "step": 25,
          "psnr": 20.56989789886188,
          "ssim": 0.3393770158290863,
          "loss": 0.011152761988341808,
          "seconds": 0.1835356317460537
        },
        {
          "step": 100,
          "psnr": 26.558956495891138,
          "ssim": 0.5981202125549316,
          "loss": 0.007712824270129204,
          "seconds": 0.7317515462636948
        },
        {
          "step": 250,
          "psnr": 27.85434983295604,
          "ssim": 0.6567237973213196,
          "loss": 0.007322958670556545,
          "seconds": 1.8323785178363323
        },
        {
          "step": 500,
          "psnr": 28.526893301119568,
          "ssim": 0.6909575462341309,
          "loss": 0.007100442424416542,
          "seconds": 3.654006015509367
        },
        {
          "step": 1000,
          "psnr": 29.296661181652254,
          "ssim": 0.7198262214660645,
          "loss": 0.00694455998018384,
          "seconds": 7.269750283099711
        },
        {
          "step": 1500,
          "psnr": 29.419584689043997,
          "ssim": 0.7243571877479553,
          "loss": 0.006896394304931164,
          "seconds": 10.681709043681622
        },
        {
          "step": 2000,
          "psnr": 29.50188579409042,
          "ssim": 0.7275323271751404,
          "loss": 0.0068528237752616405,
          "seconds": 14.060748337768018
        }
      ]
    },
    {
      "id": "benchmark-13-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "13",
      "name": "Woodland",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 8.444702639244497,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.13773148186259,
          "ssim": 0.8647634387016296
        },
        "ZS-N2N": {
          "psnr": 28.990869952374677,
          "ssim": 0.8960990905761719
        },
        "Gaussian blur": {
          "psnr": 24.007270016244707,
          "ssim": 0.6926572322845459
        },
        "Median": {
          "psnr": 23.282164564248315,
          "ssim": 0.6329380869865417
        },
        "Non-local means": {
          "psnr": 27.402492202336184,
          "ssim": 0.7220894694328308
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 28.13773148186259,
          "ssim": 0.8647634387016296,
          "loss": null,
          "seconds": 0.01492843683809042,
          "image": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 28.149386226690233,
          "ssim": 0.8656592965126038,
          "loss": 0.004460753407329321,
          "seconds": 0.208422577008605,
          "image": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.011064907168915,
          "ssim": 0.885185956954956,
          "loss": 0.003746694652363658,
          "seconds": 0.7754069659858942,
          "image": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 30.251324963443466,
          "ssim": 0.9171440005302429,
          "loss": 0.00353029603138566,
          "seconds": 1.4684474309906363,
          "image": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 29.97259473624495,
          "ssim": 0.9089586138725281,
          "loss": 0.003457441693171859,
          "seconds": 2.519994243979454,
          "image": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 29.463667108102296,
          "ssim": 0.9024178981781006,
          "loss": 0.003391365986317396,
          "seconds": 4.555732767097652,
          "image": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 29.232023137875423,
          "ssim": 0.8993391990661621,
          "loss": 0.003352766390889883,
          "seconds": 6.576569537632167,
          "image": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 28.990869952374677,
          "ssim": 0.8960990905761719,
          "loss": 0.003320881398394704,
          "seconds": 8.389506669715047,
          "image": "assets/generated/benchmark-13-gaussian-10-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-13-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "13",
      "name": "Woodland",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.402988662943244,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.303775975315638,
          "ssim": 0.5624859929084778
        },
        "ZS-N2N": {
          "psnr": 26.09926291786649,
          "ssim": 0.7776890397071838
        },
        "Gaussian blur": {
          "psnr": 23.183314377798887,
          "ssim": 0.6259968876838684
        },
        "Median": {
          "psnr": 22.07742021462891,
          "ssim": 0.5364793539047241
        },
        "Non-local means": {
          "psnr": 24.17939577188577,
          "ssim": 0.5527372360229492
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.303775975315638,
          "ssim": 0.5624859929084778,
          "loss": null,
          "seconds": 0.01906003337353468,
          "image": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.982412472241744,
          "ssim": 0.619804859161377,
          "loss": 0.010713422670960426,
          "seconds": 0.2782075759023428,
          "image": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 26.105731067882378,
          "ssim": 0.7934045195579529,
          "loss": 0.008218195289373398,
          "seconds": 0.8422299502417445,
          "image": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 26.337714904069646,
          "ssim": 0.7931676506996155,
          "loss": 0.00803550984710455,
          "seconds": 1.8919247100129724,
          "image": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 26.29585808880995,
          "ssim": 0.7889183163642883,
          "loss": 0.00797517690807581,
          "seconds": 3.6821640711277723,
          "image": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 26.24001969680648,
          "ssim": 0.7834247946739197,
          "loss": 0.007885528728365898,
          "seconds": 7.323149649426341,
          "image": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 26.176999715139054,
          "ssim": 0.7806122899055481,
          "loss": 0.00784964021295309,
          "seconds": 10.88686914369464,
          "image": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 26.09926291786649,
          "ssim": 0.7776890397071838,
          "loss": 0.007810166571289301,
          "seconds": 14.298209110274911,
          "image": "assets/generated/benchmark-13-gaussian-25-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-13-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "13",
      "name": "Woodland",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 15.067637423984706,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.752721594231165,
          "ssim": 0.2980504333972931
        },
        "ZS-N2N": {
          "psnr": 22.833559680331472,
          "ssim": 0.592021644115448
        },
        "Gaussian blur": {
          "psnr": 21.230390749893072,
          "ssim": 0.4895433485507965
        },
        "Median": {
          "psnr": 19.54596508390121,
          "ssim": 0.3815429210662842
        },
        "Non-local means": {
          "psnr": 21.75464764726606,
          "ssim": 0.404670387506485
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 14.752721594231165,
          "ssim": 0.2980504333972931,
          "loss": null,
          "seconds": 0.021328146569430828,
          "image": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 19.377813159955647,
          "ssim": 0.4662835896015167,
          "loss": 0.025215301662683487,
          "seconds": 0.27843425888568163,
          "image": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 22.728798773686183,
          "ssim": 0.6149006485939026,
          "loss": 0.021176284179091454,
          "seconds": 0.8938712598755956,
          "image": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 22.897091784418432,
          "ssim": 0.61798495054245,
          "loss": 0.020927632227540016,
          "seconds": 1.9978129900991917,
          "image": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 22.903586431336258,
          "ssim": 0.6138534545898438,
          "loss": 0.020774120464920998,
          "seconds": 3.9060490038245916,
          "image": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 22.88087731365996,
          "ssim": 0.6032629609107971,
          "loss": 0.02057085745036602,
          "seconds": 7.543781036511064,
          "image": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 22.837707950692128,
          "ssim": 0.5979129672050476,
          "loss": 0.02048024907708168,
          "seconds": 11.377874254249036,
          "image": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 22.833559680331472,
          "ssim": 0.592021644115448,
          "loss": 0.020391304045915604,
          "seconds": 15.010677042417228,
          "image": "assets/generated/benchmark-13-gaussian-50-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-13-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "13",
      "name": "Woodland",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 15.019143784418702,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.390095080743894,
          "ssim": 0.3062779903411865
        },
        "ZS-N2N": {
          "psnr": 22.966816884305512,
          "ssim": 0.6232596039772034
        },
        "Gaussian blur": {
          "psnr": 21.30666191232295,
          "ssim": 0.5160585045814514
        },
        "Median": {
          "psnr": 19.225505925943484,
          "ssim": 0.38015738129615784
        },
        "Non-local means": {
          "psnr": 21.395439451347507,
          "ssim": 0.37347713112831116
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 14.390095080743894,
          "ssim": 0.3062779903411865,
          "loss": null,
          "seconds": 0.01795242913067341,
          "image": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 19.732811150556035,
          "ssim": 0.5074979662895203,
          "loss": 0.027266662567853928,
          "seconds": 0.2669612877070904,
          "image": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 23.02334065953751,
          "ssim": 0.6465795636177063,
          "loss": 0.023405874148011208,
          "seconds": 0.8731867372989655,
          "image": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 23.144633248709177,
          "ssim": 0.6481336951255798,
          "loss": 0.023142293095588684,
          "seconds": 2.0459142373874784,
          "image": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 23.126322898369974,
          "ssim": 0.6432517170906067,
          "loss": 0.0229406226426363,
          "seconds": 3.9141563400626183,
          "image": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 23.031394064381132,
          "ssim": 0.6337099075317383,
          "loss": 0.02271272987127304,
          "seconds": 7.594548894092441,
          "image": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 23.024743743475213,
          "ssim": 0.628851592540741,
          "loss": 0.022578040137887,
          "seconds": 11.248702281154692,
          "image": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 22.966816884305512,
          "ssim": 0.6232596039772034,
          "loss": 0.022454405203461647,
          "seconds": 14.954771681688726,
          "image": "assets/generated/benchmark-13-poisson-10-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-13-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "13",
      "name": "Woodland",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.880388823337853,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 18.369834620701504,
          "ssim": 0.49633947014808655
        },
        "ZS-N2N": {
          "psnr": 25.008764554635114,
          "ssim": 0.7526362538337708
        },
        "Gaussian blur": {
          "psnr": 22.78776061251339,
          "ssim": 0.6095614433288574
        },
        "Median": {
          "psnr": 21.343665979575203,
          "ssim": 0.504128634929657
        },
        "Non-local means": {
          "psnr": 23.16317194720537,
          "ssim": 0.5339187979698181
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 18.369834620701504,
          "ssim": 0.49633947014808655,
          "loss": null,
          "seconds": 0.02362653613090515,
          "image": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.16491626403335,
          "ssim": 0.5979006886482239,
          "loss": 0.014056727290153503,
          "seconds": 0.2726889094337821,
          "image": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 25.15591871241998,
          "ssim": 0.7680105566978455,
          "loss": 0.011269762180745602,
          "seconds": 0.9000480929389596,
          "image": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 25.205209353792213,
          "ssim": 0.7679727077484131,
          "loss": 0.011134626343846321,
          "seconds": 2.0481927059590816,
          "image": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 25.19603804742647,
          "ssim": 0.7640405297279358,
          "loss": 0.011018022894859314,
          "seconds": 3.958637154661119,
          "image": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 25.150926650694796,
          "ssim": 0.7601528763771057,
          "loss": 0.010878423228859901,
          "seconds": 7.695436987094581,
          "image": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 25.095530610817242,
          "ssim": 0.756607711315155,
          "loss": 0.010796393267810345,
          "seconds": 11.289172930642962,
          "image": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 25.008764554635114,
          "ssim": 0.7526362538337708,
          "loss": 0.010726634413003922,
          "seconds": 14.839121884666383,
          "image": "assets/generated/benchmark-13-poisson-25-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-13-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "13",
      "name": "Woodland",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.62863109447062,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 21.400606039774082,
          "ssim": 0.6448931694030762
        },
        "ZS-N2N": {
          "psnr": 26.682734553043055,
          "ssim": 0.823333740234375
        },
        "Gaussian blur": {
          "psnr": 23.44503645962014,
          "ssim": 0.6536832451820374
        },
        "Median": {
          "psnr": 22.297257517303237,
          "ssim": 0.5673123598098755
        },
        "Non-local means": {
          "psnr": 24.247657414038443,
          "ssim": 0.5620147585868835
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 21.400606039774082,
          "ssim": 0.6448931694030762,
          "loss": null,
          "seconds": 0.02498118206858635,
          "image": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 22.870401844638664,
          "ssim": 0.6889945864677429,
          "loss": 0.009153582155704498,
          "seconds": 0.22678577341139317,
          "image": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 26.937462697907854,
          "ssim": 0.8385763168334961,
          "loss": 0.007110915146768093,
          "seconds": 0.8893986092880368,
          "image": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 27.08233172191552,
          "ssim": 0.8383652567863464,
          "loss": 0.0069491202011704445,
          "seconds": 2.0015271054580808,
          "image": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 26.98066230375602,
          "ssim": 0.8325471878051758,
          "loss": 0.006884702481329441,
          "seconds": 3.7577356658875942,
          "image": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 26.88427198757395,
          "ssim": 0.8285748958587646,
          "loss": 0.006796533241868019,
          "seconds": 7.024515146389604,
          "image": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 26.800662882650034,
          "ssim": 0.8260223865509033,
          "loss": 0.006747298873960972,
          "seconds": 10.74735698569566,
          "image": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 26.682734553043055,
          "ssim": 0.823333740234375,
          "loss": 0.006708941888064146,
          "seconds": 14.56995654758066,
          "image": "assets/generated/benchmark-13-poisson-50-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-14-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "14",
      "name": "Kodak 14",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.9388494761660695,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.151586023135376,
          "ssim": 0.8116812109947205
        },
        "ZS-N2N": {
          "psnr": 32.10361404527394,
          "ssim": 0.9240695834159851
        },
        "Gaussian blur": {
          "psnr": 26.74002949805532,
          "ssim": 0.8371782302856445
        },
        "Median": {
          "psnr": 27.113868632719704,
          "ssim": 0.8196137547492981
        },
        "Non-local means": {
          "psnr": 31.425097408913786,
          "ssim": 0.8969694972038269
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.151586023135376,
          "ssim": 0.8116812109947205,
          "loss": null,
          "seconds": 0.012321851216256618
        },
        {
          "step": 25,
          "psnr": 27.752465289139433,
          "ssim": 0.8144521713256836,
          "loss": 0.0030032882932573557,
          "seconds": 0.14051703363656998
        },
        {
          "step": 100,
          "psnr": 29.58908842619791,
          "ssim": 0.8515195250511169,
          "loss": 0.0024901877623051405,
          "seconds": 0.4645645869895816
        },
        {
          "step": 250,
          "psnr": 31.417130605045465,
          "ssim": 0.8975626826286316,
          "loss": 0.0023077402729541063,
          "seconds": 1.016986047849059
        },
        {
          "step": 500,
          "psnr": 31.84148148851474,
          "ssim": 0.9078162312507629,
          "loss": 0.0022470648400485516,
          "seconds": 1.898467724211514
        },
        {
          "step": 1000,
          "psnr": 31.93529106898366,
          "ssim": 0.9184648394584656,
          "loss": 0.002182175638154149,
          "seconds": 3.800872822292149
        },
        {
          "step": 1500,
          "psnr": 32.149769482046544,
          "ssim": 0.9217696189880371,
          "loss": 0.002134170150384307,
          "seconds": 6.031159987673163
        },
        {
          "step": 2000,
          "psnr": 32.10361404527394,
          "ssim": 0.9240695834159851,
          "loss": 0.002108408138155937,
          "seconds": 7.938696700148284
        }
      ]
    },
    {
      "id": "benchmark-14-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "14",
      "name": "Kodak 14",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.309094406664371,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.393170659317445,
          "ssim": 0.5189188122749329
        },
        "ZS-N2N": {
          "psnr": 27.174662380532922,
          "ssim": 0.8079664707183838
        },
        "Gaussian blur": {
          "psnr": 25.318943464216165,
          "ssim": 0.7417088150978088
        },
        "Median": {
          "psnr": 24.47018639169479,
          "ssim": 0.6741426587104797
        },
        "Non-local means": {
          "psnr": 27.092690808537995,
          "ssim": 0.7767565250396729
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.393170659317445,
          "ssim": 0.5189188122749329,
          "loss": null,
          "seconds": 0.012097939848899841
        },
        {
          "step": 25,
          "psnr": 21.39533348287138,
          "ssim": 0.5585479140281677,
          "loss": 0.009644055739045143,
          "seconds": 0.17236170452088118
        },
        {
          "step": 100,
          "psnr": 25.777083577906037,
          "ssim": 0.7387142181396484,
          "loss": 0.007462968118488789,
          "seconds": 0.7203032402321696
        },
        {
          "step": 250,
          "psnr": 26.183049807893646,
          "ssim": 0.7546761631965637,
          "loss": 0.007259489968419075,
          "seconds": 1.826812632381916
        },
        {
          "step": 500,
          "psnr": 26.513669737673133,
          "ssim": 0.7727144360542297,
          "loss": 0.007076319772750139,
          "seconds": 3.660843719728291
        },
        {
          "step": 1000,
          "psnr": 26.950051863926987,
          "ssim": 0.7967051863670349,
          "loss": 0.0068426309153437614,
          "seconds": 7.14225195068866
        },
        {
          "step": 1500,
          "psnr": 27.095219822153705,
          "ssim": 0.8034601211547852,
          "loss": 0.00675733108073473,
          "seconds": 10.701586852781475
        },
        {
          "step": 2000,
          "psnr": 27.174662380532922,
          "ssim": 0.8079664707183838,
          "loss": 0.0066786473616957664,
          "seconds": 14.3088483447209
        }
      ]
    },
    {
      "id": "benchmark-14-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "14",
      "name": "Kodak 14",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.548991053365171,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.867982745143424,
          "ssim": 0.28850236535072327
        },
        "ZS-N2N": {
          "psnr": 23.049904009387554,
          "ssim": 0.6451497673988342
        },
        "Gaussian blur": {
          "psnr": 22.41742413293542,
          "ssim": 0.5785560011863708
        },
        "Median": {
          "psnr": 20.728190913855524,
          "ssim": 0.48182377219200134
        },
        "Non-local means": {
          "psnr": 23.19812817246354,
          "ssim": 0.6154621243476868
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.867982745143424,
          "ssim": 0.28850236535072327,
          "loss": null,
          "seconds": 0.025623214431107044
        },
        {
          "step": 25,
          "psnr": 18.57771316957748,
          "ssim": 0.4190731942653656,
          "loss": 0.025220276787877083,
          "seconds": 0.2366701988503337
        },
        {
          "step": 100,
          "psnr": 22.210261291680165,
          "ssim": 0.5898686051368713,
          "loss": 0.021099625155329704,
          "seconds": 0.7963097598403692
        },
        {
          "step": 250,
          "psnr": 22.54221381678824,
          "ssim": 0.6088226437568665,
          "loss": 0.02066284976899624,
          "seconds": 1.8804174168035388
        },
        {
          "step": 500,
          "psnr": 22.694441888439513,
          "ssim": 0.624664843082428,
          "loss": 0.020329734310507774,
          "seconds": 3.6767118964344263
        },
        {
          "step": 1000,
          "psnr": 22.696378085734644,
          "ssim": 0.6378973126411438,
          "loss": 0.02003151923418045,
          "seconds": 7.241157989948988
        },
        {
          "step": 1500,
          "psnr": 23.060004571286253,
          "ssim": 0.6436169147491455,
          "loss": 0.01975373737514019,
          "seconds": 10.93806976545602
        },
        {
          "step": 2000,
          "psnr": 23.049904009387554,
          "ssim": 0.6451497673988342,
          "loss": 0.019598491489887238,
          "seconds": 14.548663441091776
        }
      ]
    },
    {
      "id": "benchmark-14-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "14",
      "name": "Kodak 14",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.253574567846954,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.613053900147147,
          "ssim": 0.28374242782592773
        },
        "ZS-N2N": {
          "psnr": 23.177698904774875,
          "ssim": 0.6395799517631531
        },
        "Gaussian blur": {
          "psnr": 22.045019621511184,
          "ssim": 0.5742916464805603
        },
        "Median": {
          "psnr": 19.77681859699852,
          "ssim": 0.4598463773727417
        },
        "Non-local means": {
          "psnr": 22.44880694816794,
          "ssim": 0.5824285745620728
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.613053900147147,
          "ssim": 0.28374242782592773,
          "loss": null,
          "seconds": 0.01827667560428381
        },
        {
          "step": 25,
          "psnr": 18.696949234533605,
          "ssim": 0.4395188093185425,
          "loss": 0.03217700496315956,
          "seconds": 0.20419009309262037
        },
        {
          "step": 100,
          "psnr": 22.084531204762,
          "ssim": 0.5893908143043518,
          "loss": 0.02774008736014366,
          "seconds": 0.7632823185995221
        },
        {
          "step": 250,
          "psnr": 22.501190895757862,
          "ssim": 0.6088499426841736,
          "loss": 0.02714625373482704,
          "seconds": 1.8488104455173016
        },
        {
          "step": 500,
          "psnr": 22.682198060409398,
          "ssim": 0.6238415241241455,
          "loss": 0.026788005605340004,
          "seconds": 3.593951765447855
        },
        {
          "step": 1000,
          "psnr": 23.11878708621044,
          "ssim": 0.638718843460083,
          "loss": 0.026112832129001617,
          "seconds": 7.008890614844859
        },
        {
          "step": 1500,
          "psnr": 23.179579174447134,
          "ssim": 0.6405195593833923,
          "loss": 0.025919480249285698,
          "seconds": 10.658750733360648
        },
        {
          "step": 2000,
          "psnr": 23.177698904774875,
          "ssim": 0.6395799517631531,
          "loss": 0.02578471042215824,
          "seconds": 14.25323022250086
        }
      ]
    },
    {
      "id": "benchmark-14-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "14",
      "name": "Kodak 14",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.164154811762273,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.57268852827288,
          "ssim": 0.4387754499912262
        },
        "ZS-N2N": {
          "psnr": 25.64610742888803,
          "ssim": 0.7565844655036926
        },
        "Gaussian blur": {
          "psnr": 24.33999313992627,
          "ssim": 0.6909963488578796
        },
        "Median": {
          "psnr": 22.882014803550483,
          "ssim": 0.6077064871788025
        },
        "Non-local means": {
          "psnr": 25.380061408399936,
          "ssim": 0.7233783602714539
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 17.57268852827288,
          "ssim": 0.4387754499912262,
          "loss": null,
          "seconds": 0.017669640481472015
        },
        {
          "step": 25,
          "psnr": 20.164573347670643,
          "ssim": 0.5189535021781921,
          "loss": 0.01582171395421028,
          "seconds": 0.20459659211337566
        },
        {
          "step": 100,
          "psnr": 24.29748095899582,
          "ssim": 0.692244291305542,
          "loss": 0.01264636218547821,
          "seconds": 0.7532651200890541
        },
        {
          "step": 250,
          "psnr": 24.787115587975684,
          "ssim": 0.711682140827179,
          "loss": 0.012280991300940514,
          "seconds": 1.8232354568317533
        },
        {
          "step": 500,
          "psnr": 25.16814116222391,
          "ssim": 0.7307369112968445,
          "loss": 0.011980922892689705,
          "seconds": 3.607500153593719
        },
        {
          "step": 1000,
          "psnr": 25.55476292761059,
          "ssim": 0.7501212954521179,
          "loss": 0.011651630513370037,
          "seconds": 7.124232694506645
        },
        {
          "step": 1500,
          "psnr": 25.64959189481781,
          "ssim": 0.7542877197265625,
          "loss": 0.011537735350430012,
          "seconds": 10.618529452942312
        },
        {
          "step": 2000,
          "psnr": 25.64610742888803,
          "ssim": 0.7565844655036926,
          "loss": 0.011471327394247055,
          "seconds": 14.163885734975338
        }
      ]
    },
    {
      "id": "benchmark-14-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "14",
      "name": "Kodak 14",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.39793076645583,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.59125286595759,
          "ssim": 0.5627623200416565
        },
        "ZS-N2N": {
          "psnr": 27.66424542873947,
          "ssim": 0.8260735869407654
        },
        "Gaussian blur": {
          "psnr": 25.50556515019216,
          "ssim": 0.7564268708229065
        },
        "Median": {
          "psnr": 24.623084827279925,
          "ssim": 0.694924533367157
        },
        "Non-local means": {
          "psnr": 27.02037000547586,
          "ssim": 0.7910340428352356
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.59125286595759,
          "ssim": 0.5627623200416565,
          "loss": null,
          "seconds": 0.018413311801850796
        },
        {
          "step": 25,
          "psnr": 21.83015173743336,
          "ssim": 0.600764274597168,
          "loss": 0.009269905276596546,
          "seconds": 0.20942184329032898
        },
        {
          "step": 100,
          "psnr": 26.069797652933453,
          "ssim": 0.7588329911231995,
          "loss": 0.00722147710621357,
          "seconds": 0.7670941986143589
        },
        {
          "step": 250,
          "psnr": 26.639747757466218,
          "ssim": 0.7805035710334778,
          "loss": 0.006981981452554464,
          "seconds": 1.881101449020207
        },
        {
          "step": 500,
          "psnr": 27.009979624978175,
          "ssim": 0.7956152558326721,
          "loss": 0.006800335366278887,
          "seconds": 3.6929662032052875
        },
        {
          "step": 1000,
          "psnr": 27.46041256648701,
          "ssim": 0.8182005882263184,
          "loss": 0.006593993864953518,
          "seconds": 7.2626254530623555
        },
        {
          "step": 1500,
          "psnr": 27.607430538162127,
          "ssim": 0.8228725790977478,
          "loss": 0.006502323318272829,
          "seconds": 10.809112817049026
        },
        {
          "step": 2000,
          "psnr": 27.66424542873947,
          "ssim": 0.8260735869407654,
          "loss": 0.006431147456169128,
          "seconds": 14.397507506422698
        }
      ]
    },
    {
      "id": "benchmark-15-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "15",
      "name": "Kodak 15",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 9.194726672023535,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.22226546358393,
          "ssim": 0.663175106048584
        },
        "ZS-N2N": {
          "psnr": 33.802059529169064,
          "ssim": 0.8850300908088684
        },
        "Gaussian blur": {
          "psnr": 30.468409695413317,
          "ssim": 0.8331976532936096
        },
        "Median": {
          "psnr": 29.89180747635663,
          "ssim": 0.7802937626838684
        },
        "Non-local means": {
          "psnr": 33.079355712771005,
          "ssim": 0.8686385750770569
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.22226546358393,
          "ssim": 0.663175106048584,
          "loss": null,
          "seconds": 0.024185950867831707
        },
        {
          "step": 25,
          "psnr": 28.279624715195343,
          "ssim": 0.6743761897087097,
          "loss": 0.0021374451462179422,
          "seconds": 0.1656510578468442
        },
        {
          "step": 100,
          "psnr": 29.985162980801157,
          "ssim": 0.7353853583335876,
          "loss": 0.0017535847146064043,
          "seconds": 0.4869638169184327
        },
        {
          "step": 250,
          "psnr": 33.08917105901708,
          "ssim": 0.8524845242500305,
          "loss": 0.0014969331678003073,
          "seconds": 1.141928769648075
        },
        {
          "step": 500,
          "psnr": 33.59137824850471,
          "ssim": 0.8711348176002502,
          "loss": 0.001438713283278048,
          "seconds": 2.1112602381035686
        },
        {
          "step": 1000,
          "psnr": 33.722488076284634,
          "ssim": 0.8814604878425598,
          "loss": 0.001397104118950665,
          "seconds": 4.291452814824879
        },
        {
          "step": 1500,
          "psnr": 33.782831099293,
          "ssim": 0.883449375629425,
          "loss": 0.0013815650017932057,
          "seconds": 6.209389571100473
        },
        {
          "step": 2000,
          "psnr": 33.802059529169064,
          "ssim": 0.8850300908088684,
          "loss": 0.001369933015666902,
          "seconds": 9.194483956322074
        }
      ]
    },
    {
      "id": "benchmark-15-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "15",
      "name": "Kodak 15",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.204266102984548,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.57950714436548,
          "ssim": 0.32195547223091125
        },
        "ZS-N2N": {
          "psnr": 29.127508856657087,
          "ssim": 0.7405940890312195
        },
        "Gaussian blur": {
          "psnr": 27.675354386514115,
          "ssim": 0.664121150970459
        },
        "Median": {
          "psnr": 26.149579568516174,
          "ssim": 0.5561839938163757
        },
        "Non-local means": {
          "psnr": 28.919600161068864,
          "ssim": 0.7460238337516785
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.57950714436548,
          "ssim": 0.32195547223091125,
          "loss": null,
          "seconds": 0.017928596585989
        },
        {
          "step": 25,
          "psnr": 22.12650645154172,
          "ssim": 0.3820817768573761,
          "loss": 0.008126902393996716,
          "seconds": 0.19714530557394028
        },
        {
          "step": 100,
          "psnr": 27.77201969815282,
          "ssim": 0.6525280475616455,
          "loss": 0.005908412393182516,
          "seconds": 0.7463956950232387
        },
        {
          "step": 250,
          "psnr": 28.432401054561716,
          "ssim": 0.6930255889892578,
          "loss": 0.005701148882508278,
          "seconds": 1.8450355343520641
        },
        {
          "step": 500,
          "psnr": 28.810291500934394,
          "ssim": 0.718950092792511,
          "loss": 0.00555989146232605,
          "seconds": 3.6210419591516256
        },
        {
          "step": 1000,
          "psnr": 29.01521150983569,
          "ssim": 0.7330734133720398,
          "loss": 0.005439395550638437,
          "seconds": 7.204051305539906
        },
        {
          "step": 1500,
          "psnr": 29.080767318950265,
          "ssim": 0.7374632954597473,
          "loss": 0.00539653142914176,
          "seconds": 10.83562010154128
        },
        {
          "step": 2000,
          "psnr": 29.127508856657087,
          "ssim": 0.7405940890312195,
          "loss": 0.005364629905670881,
          "seconds": 13.204043495468795
        }
      ]
    },
    {
      "id": "benchmark-15-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "15",
      "name": "Kodak 15",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.174083626829088,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.18338229926181,
          "ssim": 0.14815378189086914
        },
        "ZS-N2N": {
          "psnr": 24.658189981744627,
          "ssim": 0.5604979991912842
        },
        "Gaussian blur": {
          "psnr": 23.458322135794603,
          "ssim": 0.4414187967777252
        },
        "Median": {
          "psnr": 21.614469217683858,
          "ssim": 0.3278826177120209
        },
        "Non-local means": {
          "psnr": 25.533182176403336,
          "ssim": 0.6156749725341797
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 15.18338229926181,
          "ssim": 0.14815378189086914,
          "loss": null,
          "seconds": 0.014572156593203545
        },
        {
          "step": 25,
          "psnr": 19.49444578099059,
          "ssim": 0.26794642210006714,
          "loss": 0.02132498472929001,
          "seconds": 0.17464995104819536
        },
        {
          "step": 100,
          "psnr": 24.05414970367877,
          "ssim": 0.5107006430625916,
          "loss": 0.017373550683259964,
          "seconds": 0.7195763988420367
        },
        {
          "step": 250,
          "psnr": 24.3671918646835,
          "ssim": 0.5420718193054199,
          "loss": 0.01706092245876789,
          "seconds": 1.8217057837173343
        },
        {
          "step": 500,
          "psnr": 24.535567667149603,
          "ssim": 0.5517042279243469,
          "loss": 0.016872350126504898,
          "seconds": 3.60565906111151
        },
        {
          "step": 1000,
          "psnr": 24.569963325038962,
          "ssim": 0.5585591197013855,
          "loss": 0.016677040606737137,
          "seconds": 7.169727001339197
        },
        {
          "step": 1500,
          "psnr": 24.65638656273125,
          "ssim": 0.5603514909744263,
          "loss": 0.016528509557247162,
          "seconds": 10.673491266556084
        },
        {
          "step": 2000,
          "psnr": 24.658189981744627,
          "ssim": 0.5604979991912842,
          "loss": 0.016445208340883255,
          "seconds": 14.173836165107787
        }
      ]
    },
    {
      "id": "benchmark-15-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "15",
      "name": "Kodak 15",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.482361308299005,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.567506497633731,
          "ssim": 0.19099342823028564
        },
        "ZS-N2N": {
          "psnr": 26.15524568030237,
          "ssim": 0.6300243735313416
        },
        "Gaussian blur": {
          "psnr": 24.60476173083482,
          "ssim": 0.5332840085029602
        },
        "Median": {
          "psnr": 21.90845366686455,
          "ssim": 0.36729860305786133
        },
        "Non-local means": {
          "psnr": 25.159860099618424,
          "ssim": 0.6244062781333923
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 15.567506497633731,
          "ssim": 0.19099342823028564,
          "loss": null,
          "seconds": 0.017765267752110958
        },
        {
          "step": 25,
          "psnr": 20.145766394586992,
          "ssim": 0.3331632614135742,
          "loss": 0.020661035552620888,
          "seconds": 0.16270143445581198
        },
        {
          "step": 100,
          "psnr": 25.28358830861069,
          "ssim": 0.5743288993835449,
          "loss": 0.016956912353634834,
          "seconds": 0.7270146841183305
        },
        {
          "step": 250,
          "psnr": 25.730093479103044,
          "ssim": 0.6048826575279236,
          "loss": 0.016598908230662346,
          "seconds": 1.8283292204141617
        },
        {
          "step": 500,
          "psnr": 25.955538433643078,
          "ssim": 0.619435727596283,
          "loss": 0.016334526240825653,
          "seconds": 3.6302397903054953
        },
        {
          "step": 1000,
          "psnr": 26.136366548826075,
          "ssim": 0.6284688115119934,
          "loss": 0.015994884073734283,
          "seconds": 7.27262095734477
        },
        {
          "step": 1500,
          "psnr": 26.18817709892397,
          "ssim": 0.6305809617042542,
          "loss": 0.015839453786611557,
          "seconds": 10.884994694031775
        },
        {
          "step": 2000,
          "psnr": 26.15524568030237,
          "ssim": 0.6300243735313416,
          "loss": 0.015697699040174484,
          "seconds": 14.48210952617228
        }
      ]
    },
    {
      "id": "benchmark-15-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "15",
      "name": "Kodak 15",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.289492459967732,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 19.540269425388107,
          "ssim": 0.32988595962524414
        },
        "ZS-N2N": {
          "psnr": 28.742736109056647,
          "ssim": 0.7441805005073547
        },
        "Gaussian blur": {
          "psnr": 27.40791462604497,
          "ssim": 0.6766364574432373
        },
        "Median": {
          "psnr": 25.425585606278148,
          "ssim": 0.5573287606239319
        },
        "Non-local means": {
          "psnr": 26.929320331982645,
          "ssim": 0.7162244319915771
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 19.540269425388107,
          "ssim": 0.32988595962524414,
          "loss": null,
          "seconds": 0.017825903370976448
        },
        {
          "step": 25,
          "psnr": 21.74835674605915,
          "ssim": 0.4087338447570801,
          "loss": 0.009928707964718342,
          "seconds": 0.2047133520245552
        },
        {
          "step": 100,
          "psnr": 27.47677477343258,
          "ssim": 0.6700775027275085,
          "loss": 0.007446682080626488,
          "seconds": 0.7582565564662218
        },
        {
          "step": 250,
          "psnr": 28.006880869655433,
          "ssim": 0.6996805667877197,
          "loss": 0.007260281126946211,
          "seconds": 1.8419941579923034
        },
        {
          "step": 500,
          "psnr": 28.249311884234928,
          "ssim": 0.7184783816337585,
          "loss": 0.007088335230946541,
          "seconds": 3.5934775145724416
        },
        {
          "step": 1000,
          "psnr": 28.659104660421043,
          "ssim": 0.737654983997345,
          "loss": 0.006900794804096222,
          "seconds": 7.126465169712901
        },
        {
          "step": 1500,
          "psnr": 28.723087925022625,
          "ssim": 0.7422916293144226,
          "loss": 0.006833062972873449,
          "seconds": 10.718854007311165
        },
        {
          "step": 2000,
          "psnr": 28.742736109056647,
          "ssim": 0.7441805005073547,
          "loss": 0.006766126491129398,
          "seconds": 14.289213533513248
        }
      ]
    },
    {
      "id": "benchmark-15-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "15",
      "name": "Kodak 15",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.463176686316729,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 22.53084857400411,
          "ssim": 0.4619302749633789
        },
        "ZS-N2N": {
          "psnr": 30.355843997232665,
          "ssim": 0.8077058792114258
        },
        "Gaussian blur": {
          "psnr": 28.900412253636148,
          "ssim": 0.7581093907356262
        },
        "Median": {
          "psnr": 27.419778360112893,
          "ssim": 0.6690835952758789
        },
        "Non-local means": {
          "psnr": 27.623180663874713,
          "ssim": 0.7694388031959534
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 22.53084857400411,
          "ssim": 0.4619302749633789,
          "loss": null,
          "seconds": 0.015485689043998718
        },
        {
          "step": 25,
          "psnr": 23.60210205422678,
          "ssim": 0.49985864758491516,
          "loss": 0.0057496060617268085,
          "seconds": 0.19346283376216888
        },
        {
          "step": 100,
          "psnr": 28.785948192830084,
          "ssim": 0.7266533970832825,
          "loss": 0.00418998533859849,
          "seconds": 0.746734962798655
        },
        {
          "step": 250,
          "psnr": 29.621923330572105,
          "ssim": 0.7662500739097595,
          "loss": 0.004020222462713718,
          "seconds": 1.8258113423362374
        },
        {
          "step": 500,
          "psnr": 29.855116051467384,
          "ssim": 0.7828095555305481,
          "loss": 0.003960613161325455,
          "seconds": 3.679666116833687
        },
        {
          "step": 1000,
          "psnr": 30.199349585522093,
          "ssim": 0.7994370460510254,
          "loss": 0.0038221338763833046,
          "seconds": 7.299565743654966
        },
        {
          "step": 1500,
          "psnr": 30.332970748904735,
          "ssim": 0.804783284664154,
          "loss": 0.003772035473957658,
          "seconds": 10.904166885651648
        },
        {
          "step": 2000,
          "psnr": 30.355843997232665,
          "ssim": 0.8077058792114258,
          "loss": 0.0037360491696745157,
          "seconds": 14.46283517125994
        }
      ]
    },
    {
      "id": "benchmark-16-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "16",
      "name": "Kodak 16",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.498608374036849,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.112525156873325,
          "ssim": 0.6571149230003357
        },
        "ZS-N2N": {
          "psnr": 34.429733892474495,
          "ssim": 0.8973835110664368
        },
        "Gaussian blur": {
          "psnr": 29.572205986725272,
          "ssim": 0.7880893349647522
        },
        "Median": {
          "psnr": 28.622153692002108,
          "ssim": 0.7187578678131104
        },
        "Non-local means": {
          "psnr": 32.779492290979775,
          "ssim": 0.8417356610298157
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.112525156873325,
          "ssim": 0.6571149230003357,
          "loss": null,
          "seconds": 0.023660525679588318
        },
        {
          "step": 25,
          "psnr": 28.175625087652353,
          "ssim": 0.6697373390197754,
          "loss": 0.0021096139680594206,
          "seconds": 0.21949503012001514
        },
        {
          "step": 100,
          "psnr": 30.76893240397473,
          "ssim": 0.7673079371452332,
          "loss": 0.0016511023277416825,
          "seconds": 0.795250566676259
        },
        {
          "step": 250,
          "psnr": 33.53266772500106,
          "ssim": 0.8693301677703857,
          "loss": 0.0014350732089951634,
          "seconds": 1.898470303043723
        },
        {
          "step": 500,
          "psnr": 33.8736651098756,
          "ssim": 0.8799687027931213,
          "loss": 0.0014046432916074991,
          "seconds": 3.7333609918132424
        },
        {
          "step": 1000,
          "psnr": 34.11755648389926,
          "ssim": 0.887122631072998,
          "loss": 0.00139360292814672,
          "seconds": 7.324111543595791
        },
        {
          "step": 1500,
          "psnr": 34.28023731237708,
          "ssim": 0.8922663331031799,
          "loss": 0.0013656010851264,
          "seconds": 10.90341611765325
        },
        {
          "step": 2000,
          "psnr": 34.429733892474495,
          "ssim": 0.8973835110664368,
          "loss": 0.0013524304376915097,
          "seconds": 14.498323854990304
        }
      ]
    },
    {
      "id": "benchmark-16-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "16",
      "name": "Kodak 16",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 9.006011980585754,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.195308046519045,
          "ssim": 0.3025774359703064
        },
        "ZS-N2N": {
          "psnr": 29.56864160792159,
          "ssim": 0.7539719939231873
        },
        "Gaussian blur": {
          "psnr": 27.186251679274957,
          "ssim": 0.6128869652748108
        },
        "Median": {
          "psnr": 25.53619294543037,
          "ssim": 0.4935426712036133
        },
        "Non-local means": {
          "psnr": 29.029530249001276,
          "ssim": 0.6963021159172058
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.195308046519045,
          "ssim": 0.3025774359703064,
          "loss": null,
          "seconds": 0.023413630202412605
        },
        {
          "step": 25,
          "psnr": 22.009051536852013,
          "ssim": 0.3676551878452301,
          "loss": 0.008625864051282406,
          "seconds": 0.2085994966328144
        },
        {
          "step": 100,
          "psnr": 28.097436770371402,
          "ssim": 0.6638915538787842,
          "loss": 0.006195248104631901,
          "seconds": 0.7082811929285526
        },
        {
          "step": 250,
          "psnr": 28.567746175218804,
          "ssim": 0.6955497860908508,
          "loss": 0.006061236374080181,
          "seconds": 1.20842410530895
        },
        {
          "step": 500,
          "psnr": 28.863494791118743,
          "ssim": 0.7131174206733704,
          "loss": 0.005966670345515013,
          "seconds": 1.9754679361358285
        },
        {
          "step": 1000,
          "psnr": 29.353068956069976,
          "ssim": 0.7447333931922913,
          "loss": 0.005859995726495981,
          "seconds": 3.996068133972585
        },
        {
          "step": 1500,
          "psnr": 29.499524249022095,
          "ssim": 0.7504372000694275,
          "loss": 0.005796503275632858,
          "seconds": 5.985762693919241
        },
        {
          "step": 2000,
          "psnr": 29.56864160792159,
          "ssim": 0.7539719939231873,
          "loss": 0.00576696265488863,
          "seconds": 9.005747391842306
        }
      ]
    },
    {
      "id": "benchmark-16-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "16",
      "name": "Kodak 16",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.481393701396883,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.506979521001071,
          "ssim": 0.1309196799993515
        },
        "ZS-N2N": {
          "psnr": 25.679205686999715,
          "ssim": 0.5546963214874268
        },
        "Gaussian blur": {
          "psnr": 23.383183213227024,
          "ssim": 0.3836793899536133
        },
        "Median": {
          "psnr": 21.166040328460774,
          "ssim": 0.27096661925315857
        },
        "Non-local means": {
          "psnr": 26.291322297523184,
          "ssim": 0.5742182731628418
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.506979521001071,
          "ssim": 0.1309196799993515,
          "loss": null,
          "seconds": 0.022761297412216663
        },
        {
          "step": 25,
          "psnr": 19.36698381034096,
          "ssim": 0.24861417710781097,
          "loss": 0.02480650506913662,
          "seconds": 0.1952453125268221
        },
        {
          "step": 100,
          "psnr": 25.06931793934228,
          "ssim": 0.5128797888755798,
          "loss": 0.020072350278496742,
          "seconds": 0.7648682780563831
        },
        {
          "step": 250,
          "psnr": 25.294290108064146,
          "ssim": 0.5313319563865662,
          "loss": 0.01989874057471752,
          "seconds": 1.865169725380838
        },
        {
          "step": 500,
          "psnr": 25.45472330295615,
          "ssim": 0.544914186000824,
          "loss": 0.019714314490556717,
          "seconds": 3.665931255556643
        },
        {
          "step": 1000,
          "psnr": 25.61740732264901,
          "ssim": 0.5523436665534973,
          "loss": 0.01948576793074608,
          "seconds": 7.291565552353859
        },
        {
          "step": 1500,
          "psnr": 25.660868459023618,
          "ssim": 0.5548391342163086,
          "loss": 0.019402749836444855,
          "seconds": 10.877098456025124
        },
        {
          "step": 2000,
          "psnr": 25.679205686999715,
          "ssim": 0.5546963214874268,
          "loss": 0.01932283490896225,
          "seconds": 14.481083241291344
        }
      ]
    },
    {
      "id": "benchmark-16-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "16",
      "name": "Kodak 16",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.995021780952811,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.879287770754754,
          "ssim": 0.1360304206609726
        },
        "ZS-N2N": {
          "psnr": 26.050393583141492,
          "ssim": 0.5648358464241028
        },
        "Gaussian blur": {
          "psnr": 22.970909294044688,
          "ssim": 0.3786139190196991
        },
        "Median": {
          "psnr": 20.428625579308534,
          "ssim": 0.25581812858581543
        },
        "Non-local means": {
          "psnr": 25.871454688086043,
          "ssim": 0.5221154689788818
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.879287770754754,
          "ssim": 0.1360304206609726,
          "loss": null,
          "seconds": 0.01909038331359625
        },
        {
          "step": 25,
          "psnr": 19.32145041216856,
          "ssim": 0.26639994978904724,
          "loss": 0.027996674180030823,
          "seconds": 0.21457925625145435
        },
        {
          "step": 100,
          "psnr": 25.162957755213164,
          "ssim": 0.5099169611930847,
          "loss": 0.02318633534014225,
          "seconds": 0.7712229685857892
        },
        {
          "step": 250,
          "psnr": 25.39441556311491,
          "ssim": 0.530772864818573,
          "loss": 0.022974219173192978,
          "seconds": 1.864965669810772
        },
        {
          "step": 500,
          "psnr": 25.713610963066888,
          "ssim": 0.5462123155593872,
          "loss": 0.02274405024945736,
          "seconds": 3.6875133076682687
        },
        {
          "step": 1000,
          "psnr": 25.92188859355788,
          "ssim": 0.5562964081764221,
          "loss": 0.022499633952975273,
          "seconds": 7.17861751653254
        },
        {
          "step": 1500,
          "psnr": 26.02114526779912,
          "ssim": 0.5616621971130371,
          "loss": 0.022363269701600075,
          "seconds": 10.49665120150894
        },
        {
          "step": 2000,
          "psnr": 26.050393583141492,
          "ssim": 0.5648358464241028,
          "loss": 0.022260043770074844,
          "seconds": 12.994676299393177
        }
      ]
    },
    {
      "id": "benchmark-16-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "16",
      "name": "Kodak 16",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.672826868481934,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.88055187360626,
          "ssim": 0.24189448356628418
        },
        "ZS-N2N": {
          "psnr": 28.423862019101197,
          "ssim": 0.6968430876731873
        },
        "Gaussian blur": {
          "psnr": 25.922169321533858,
          "ssim": 0.5317888855934143
        },
        "Median": {
          "psnr": 23.857026666532583,
          "ssim": 0.4028952419757843
        },
        "Non-local means": {
          "psnr": 27.597781454083645,
          "ssim": 0.5954815149307251
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 17.88055187360626,
          "ssim": 0.24189448356628418,
          "loss": null,
          "seconds": 0.015875731594860554
        },
        {
          "step": 25,
          "psnr": 20.73706772596648,
          "ssim": 0.32932761311531067,
          "loss": 0.013339935801923275,
          "seconds": 0.1958928545936942
        },
        {
          "step": 100,
          "psnr": 27.214857059388358,
          "ssim": 0.6207984685897827,
          "loss": 0.009896096773445606,
          "seconds": 0.7959695793688297
        },
        {
          "step": 250,
          "psnr": 27.65595773711282,
          "ssim": 0.6490101218223572,
          "loss": 0.009725085459649563,
          "seconds": 1.9369848053902388
        },
        {
          "step": 500,
          "psnr": 28.02249741805483,
          "ssim": 0.679664671421051,
          "loss": 0.009627984836697578,
          "seconds": 3.7974302219226956
        },
        {
          "step": 1000,
          "psnr": 28.306159581561833,
          "ssim": 0.6916675567626953,
          "loss": 0.009463462978601456,
          "seconds": 7.359170217998326
        },
        {
          "step": 1500,
          "psnr": 28.36763341211784,
          "ssim": 0.6949091553688049,
          "loss": 0.009414687752723694,
          "seconds": 10.95645078085363
        },
        {
          "step": 2000,
          "psnr": 28.423862019101197,
          "ssim": 0.6968430876731873,
          "loss": 0.009365387260913849,
          "seconds": 14.672574293799698
        }
      ]
    },
    {
      "id": "benchmark-16-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "16",
      "name": "Kodak 16",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.29197801463306,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.896904116936284,
          "ssim": 0.351116418838501
        },
        "ZS-N2N": {
          "psnr": 30.1854155545076,
          "ssim": 0.7744587063789368
        },
        "Gaussian blur": {
          "psnr": 27.553792519895346,
          "ssim": 0.6337710022926331
        },
        "Median": {
          "psnr": 25.879736499096687,
          "ssim": 0.516801655292511
        },
        "Non-local means": {
          "psnr": 28.950526128601368,
          "ssim": 0.674250602722168
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.896904116936284,
          "ssim": 0.351116418838501,
          "loss": null,
          "seconds": 0.019873312674462795
        },
        {
          "step": 25,
          "psnr": 22.576452493792537,
          "ssim": 0.4110565185546875,
          "loss": 0.00754677364602685,
          "seconds": 0.1958434609696269
        },
        {
          "step": 100,
          "psnr": 28.395068840362853,
          "ssim": 0.6746975779533386,
          "loss": 0.005395951215177774,
          "seconds": 0.7456043530255556
        },
        {
          "step": 250,
          "psnr": 29.22358565604213,
          "ssim": 0.7179443836212158,
          "loss": 0.005227341782301664,
          "seconds": 1.8345275055617094
        },
        {
          "step": 500,
          "psnr": 29.553379913150742,
          "ssim": 0.7463417053222656,
          "loss": 0.005130069330334663,
          "seconds": 3.486992937512696
        },
        {
          "step": 1000,
          "psnr": 29.682852208304475,
          "ssim": 0.7645869255065918,
          "loss": 0.00514961639419198,
          "seconds": 7.06130488589406
        },
        {
          "step": 1500,
          "psnr": 30.17433769046867,
          "ssim": 0.7713919281959534,
          "loss": 0.0050340211018919945,
          "seconds": 10.655907989479601
        },
        {
          "step": 2000,
          "psnr": 30.1854155545076,
          "ssim": 0.7744587063789368,
          "loss": 0.005015734117478132,
          "seconds": 14.291712615638971
        }
      ]
    },
    {
      "id": "benchmark-17-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "17",
      "name": "Kodak 17",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.281196403317153,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.113181268135378,
          "ssim": 0.7001795172691345
        },
        "ZS-N2N": {
          "psnr": 34.47479611225091,
          "ssim": 0.9070554375648499
        },
        "Gaussian blur": {
          "psnr": 31.335501765975163,
          "ssim": 0.8650094866752625
        },
        "Median": {
          "psnr": 30.818874732111055,
          "ssim": 0.8316152095794678
        },
        "Non-local means": {
          "psnr": 33.8140476687863,
          "ssim": 0.8890352249145508
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.113181268135378,
          "ssim": 0.7001795172691345,
          "loss": null,
          "seconds": 0.01772738341242075
        },
        {
          "step": 25,
          "psnr": 27.862749269977535,
          "ssim": 0.7084693312644958,
          "loss": 0.002121633617207408,
          "seconds": 0.19189725909382105
        },
        {
          "step": 100,
          "psnr": 31.058160428682857,
          "ssim": 0.8117466568946838,
          "loss": 0.0015886144246906042,
          "seconds": 0.7456973418593407
        },
        {
          "step": 250,
          "psnr": 33.60339284815827,
          "ssim": 0.8909311294555664,
          "loss": 0.0014021636452525854,
          "seconds": 1.8554307790473104
        },
        {
          "step": 500,
          "psnr": 34.1627150291244,
          "ssim": 0.8996486067771912,
          "loss": 0.0013631649781018496,
          "seconds": 3.6686817817389965
        },
        {
          "step": 1000,
          "psnr": 34.31863842868835,
          "ssim": 0.9033362865447998,
          "loss": 0.0013473918661475182,
          "seconds": 7.195360988378525
        },
        {
          "step": 1500,
          "psnr": 34.39663806100863,
          "ssim": 0.905156672000885,
          "loss": 0.0013404242927208543,
          "seconds": 10.740320632234216
        },
        {
          "step": 2000,
          "psnr": 34.47479611225091,
          "ssim": 0.9070554375648499,
          "loss": 0.001332782325334847,
          "seconds": 14.280905475839972
        }
      ]
    },
    {
      "id": "benchmark-17-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "17",
      "name": "Kodak 17",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 9.876543970778584,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.177147165672373,
          "ssim": 0.33824849128723145
        },
        "ZS-N2N": {
          "psnr": 29.41021505488215,
          "ssim": 0.7630415558815002
        },
        "Gaussian blur": {
          "psnr": 28.100909359307835,
          "ssim": 0.7086820602416992
        },
        "Median": {
          "psnr": 26.416298332157897,
          "ssim": 0.6140410900115967
        },
        "Non-local means": {
          "psnr": 29.507333961437094,
          "ssim": 0.7663180828094482
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.177147165672373,
          "ssim": 0.33824849128723145,
          "loss": null,
          "seconds": 0.012533052824437618
        },
        {
          "step": 25,
          "psnr": 21.859872822181803,
          "ssim": 0.40938448905944824,
          "loss": 0.008726757019758224,
          "seconds": 0.1440122975036502
        },
        {
          "step": 100,
          "psnr": 28.204812504635832,
          "ssim": 0.711214005947113,
          "loss": 0.006255504675209522,
          "seconds": 0.46225494239479303
        },
        {
          "step": 250,
          "psnr": 28.836722521345454,
          "ssim": 0.7374525666236877,
          "loss": 0.00608203187584877,
          "seconds": 0.9840506343171
        },
        {
          "step": 500,
          "psnr": 28.996304414137324,
          "ssim": 0.7442960143089294,
          "loss": 0.006036627106368542,
          "seconds": 1.8135356223210692
        },
        {
          "step": 1000,
          "psnr": 29.19210246799715,
          "ssim": 0.7535345554351807,
          "loss": 0.005975371692329645,
          "seconds": 4.273190180771053
        },
        {
          "step": 1500,
          "psnr": 29.34011789336514,
          "ssim": 0.7597224116325378,
          "loss": 0.005935871507972479,
          "seconds": 7.691415686160326
        },
        {
          "step": 2000,
          "psnr": 29.41021505488215,
          "ssim": 0.7630415558815002,
          "loss": 0.0059081632643938065,
          "seconds": 9.8763038078323
        }
      ]
    },
    {
      "id": "benchmark-17-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "17",
      "name": "Kodak 17",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.65911852568388,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.421295767141755,
          "ssim": 0.14052575826644897
        },
        "ZS-N2N": {
          "psnr": 25.976549856639203,
          "ssim": 0.6163106560707092
        },
        "Gaussian blur": {
          "psnr": 23.69970153323601,
          "ssim": 0.4742439091205597
        },
        "Median": {
          "psnr": 21.46313294952028,
          "ssim": 0.36103320121765137
        },
        "Non-local means": {
          "psnr": 26.202982872543032,
          "ssim": 0.6228153109550476
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.421295767141755,
          "ssim": 0.14052575826644897,
          "loss": null,
          "seconds": 0.016760941594839096
        },
        {
          "step": 25,
          "psnr": 19.07718637206346,
          "ssim": 0.2756243348121643,
          "loss": 0.02573888935148716,
          "seconds": 0.19327590242028236
        },
        {
          "step": 100,
          "psnr": 25.336353978705326,
          "ssim": 0.584039032459259,
          "loss": 0.020609941333532333,
          "seconds": 0.7430883590131998
        },
        {
          "step": 250,
          "psnr": 25.63877272628226,
          "ssim": 0.600913405418396,
          "loss": 0.020422805100679398,
          "seconds": 1.8332224590703845
        },
        {
          "step": 500,
          "psnr": 25.779910913555895,
          "ssim": 0.608340322971344,
          "loss": 0.02028214931488037,
          "seconds": 3.6263424353674054
        },
        {
          "step": 1000,
          "psnr": 25.916725250181614,
          "ssim": 0.6150717735290527,
          "loss": 0.020074738189578056,
          "seconds": 7.1914549097418785
        },
        {
          "step": 1500,
          "psnr": 25.972640641146917,
          "ssim": 0.6176390647888184,
          "loss": 0.01998825930058956,
          "seconds": 10.67196995113045
        },
        {
          "step": 2000,
          "psnr": 25.976549856639203,
          "ssim": 0.6163106560707092,
          "loss": 0.019901059567928314,
          "seconds": 13.658789142034948
        }
      ]
    },
    {
      "id": "benchmark-17-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "17",
      "name": "Kodak 17",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.216382185928524,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.38140523104678,
          "ssim": 0.1270909160375595
        },
        "ZS-N2N": {
          "psnr": 25.767834065224697,
          "ssim": 0.588791012763977
        },
        "Gaussian blur": {
          "psnr": 22.855368680676875,
          "ssim": 0.4422013759613037
        },
        "Median": {
          "psnr": 20.248547195701903,
          "ssim": 0.3182050287723541
        },
        "Non-local means": {
          "psnr": 25.516059634526187,
          "ssim": 0.5809924602508545
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.38140523104678,
          "ssim": 0.1270909160375595,
          "loss": null,
          "seconds": 0.012235859408974648
        },
        {
          "step": 25,
          "psnr": 18.986475147745377,
          "ssim": 0.28227025270462036,
          "loss": 0.03126965090632439,
          "seconds": 0.1397376162931323
        },
        {
          "step": 100,
          "psnr": 25.183170232502302,
          "ssim": 0.5688936114311218,
          "loss": 0.02598893642425537,
          "seconds": 0.6285843988880515
        },
        {
          "step": 250,
          "psnr": 25.44965145113447,
          "ssim": 0.5830758213996887,
          "loss": 0.02577936090528965,
          "seconds": 1.7030374901369214
        },
        {
          "step": 500,
          "psnr": 25.662829515946157,
          "ssim": 0.59123295545578,
          "loss": 0.025552120059728622,
          "seconds": 3.49072786886245
        },
        {
          "step": 1000,
          "psnr": 25.48775840747779,
          "ssim": 0.5918111205101013,
          "loss": 0.025403732433915138,
          "seconds": 7.054693619720638
        },
        {
          "step": 1500,
          "psnr": 25.78058253761162,
          "ssim": 0.5907990336418152,
          "loss": 0.025126315653324127,
          "seconds": 10.624898590147495
        },
        {
          "step": 2000,
          "psnr": 25.767834065224697,
          "ssim": 0.588791012763977,
          "loss": 0.025025764480233192,
          "seconds": 14.216036370955408
        }
      ]
    },
    {
      "id": "benchmark-17-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "17",
      "name": "Kodak 17",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.414538991637528,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.366110132116972,
          "ssim": 0.24079829454421997
        },
        "ZS-N2N": {
          "psnr": 27.930302818600204,
          "ssim": 0.7043311595916748
        },
        "Gaussian blur": {
          "psnr": 26.155192695649937,
          "ssim": 0.6108465194702148
        },
        "Median": {
          "psnr": 24.032684476659387,
          "ssim": 0.4958086907863617
        },
        "Non-local means": {
          "psnr": 27.870010345993098,
          "ssim": 0.6947607398033142
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 17.366110132116972,
          "ssim": 0.24079829454421997,
          "loss": null,
          "seconds": 0.019355183467268944
        },
        {
          "step": 25,
          "psnr": 20.300964304623605,
          "ssim": 0.3446260690689087,
          "loss": 0.014848478138446808,
          "seconds": 0.19447287172079086
        },
        {
          "step": 100,
          "psnr": 27.11171013556402,
          "ssim": 0.6630216240882874,
          "loss": 0.011088181287050247,
          "seconds": 0.7460445193573833
        },
        {
          "step": 250,
          "psnr": 27.408279275396012,
          "ssim": 0.6772826313972473,
          "loss": 0.010966535657644272,
          "seconds": 1.8451722590252757
        },
        {
          "step": 500,
          "psnr": 27.532521838702394,
          "ssim": 0.6832351088523865,
          "loss": 0.010879498906433582,
          "seconds": 3.6251080436632037
        },
        {
          "step": 1000,
          "psnr": 27.75255388077983,
          "ssim": 0.6925881505012512,
          "loss": 0.010766897350549698,
          "seconds": 7.229239534586668
        },
        {
          "step": 1500,
          "psnr": 27.87541554107932,
          "ssim": 0.6983001232147217,
          "loss": 0.010709242895245552,
          "seconds": 10.86020770482719
        },
        {
          "step": 2000,
          "psnr": 27.930302818600204,
          "ssim": 0.7043311595916748,
          "loss": 0.010663328692317009,
          "seconds": 14.414278614334762
        }
      ]
    },
    {
      "id": "benchmark-17-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "17",
      "name": "Kodak 17",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.42582931369543,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.3732834580074,
          "ssim": 0.35770276188850403
        },
        "ZS-N2N": {
          "psnr": 29.65668935089763,
          "ssim": 0.7713944911956787
        },
        "Gaussian blur": {
          "psnr": 28.295115886348327,
          "ssim": 0.7217112183570862
        },
        "Median": {
          "psnr": 26.52640411043899,
          "ssim": 0.6261940002441406
        },
        "Non-local means": {
          "psnr": 29.60670170686976,
          "ssim": 0.7690388560295105
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.3732834580074,
          "ssim": 0.35770276188850403,
          "loss": null,
          "seconds": 0.01672729942947626
        },
        {
          "step": 25,
          "psnr": 22.03948450808522,
          "ssim": 0.42770329117774963,
          "loss": 0.008334748446941376,
          "seconds": 0.19656012300401926
        },
        {
          "step": 100,
          "psnr": 28.284616876128908,
          "ssim": 0.713632345199585,
          "loss": 0.005963793024420738,
          "seconds": 0.756508800201118
        },
        {
          "step": 250,
          "psnr": 29.032377336347142,
          "ssim": 0.7462409138679504,
          "loss": 0.0058086952194571495,
          "seconds": 1.8785158963873982
        },
        {
          "step": 500,
          "psnr": 29.20953281985102,
          "ssim": 0.7526530623435974,
          "loss": 0.005767777096480131,
          "seconds": 3.6960398703813553
        },
        {
          "step": 1000,
          "psnr": 29.437576349529188,
          "ssim": 0.7619137167930603,
          "loss": 0.005701720714569092,
          "seconds": 7.268964748829603
        },
        {
          "step": 1500,
          "psnr": 29.567262987682724,
          "ssim": 0.7673871517181396,
          "loss": 0.005668333265930414,
          "seconds": 10.819505442865193
        },
        {
          "step": 2000,
          "psnr": 29.65668935089763,
          "ssim": 0.7713944911956787,
          "loss": 0.005640875548124313,
          "seconds": 14.425559545867145
        }
      ]
    },
    {
      "id": "benchmark-18-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "18",
      "name": "Kodak 18",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.089339720085263,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.21476582964042,
          "ssim": 0.7134346961975098
        },
        "ZS-N2N": {
          "psnr": 28.487483849255895,
          "ssim": 0.8961874842643738
        },
        "Gaussian blur": {
          "psnr": 25.346699440209733,
          "ssim": 0.8257002234458923
        },
        "Median": {
          "psnr": 25.29675038807155,
          "ssim": 0.7902021408081055
        },
        "Non-local means": {
          "psnr": 32.04675318160366,
          "ssim": 0.8751078248023987
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.21476582964042,
          "ssim": 0.7134346961975098,
          "loss": null,
          "seconds": 0.01232476718723774
        },
        {
          "step": 25,
          "psnr": 28.37021860774967,
          "ssim": 0.7269187569618225,
          "loss": 0.003535396419465542,
          "seconds": 0.1715104542672634
        },
        {
          "step": 100,
          "psnr": 29.583998469657192,
          "ssim": 0.794736385345459,
          "loss": 0.002959607169032097,
          "seconds": 0.7145242802798748
        },
        {
          "step": 250,
          "psnr": 30.317638891059858,
          "ssim": 0.8776845932006836,
          "loss": 0.0026164897717535496,
          "seconds": 1.794839990325272
        },
        {
          "step": 500,
          "psnr": 29.622930023324674,
          "ssim": 0.8886644244194031,
          "loss": 0.002473237458616495,
          "seconds": 3.4666591212153435
        },
        {
          "step": 1000,
          "psnr": 28.85640321604887,
          "ssim": 0.8945137858390808,
          "loss": 0.002343246480450034,
          "seconds": 6.975414051674306
        },
        {
          "step": 1500,
          "psnr": 28.749076857413016,
          "ssim": 0.8966037631034851,
          "loss": 0.0022365166805684566,
          "seconds": 10.550666777417064
        },
        {
          "step": 2000,
          "psnr": 28.487483849255895,
          "ssim": 0.8961874842643738,
          "loss": 0.002178940922021866,
          "seconds": 14.089076239615679
        }
      ]
    },
    {
      "id": "benchmark-18-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "18",
      "name": "Kodak 18",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.597872695885599,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.48101605672009,
          "ssim": 0.3997149169445038
        },
        "ZS-N2N": {
          "psnr": 26.11246829424548,
          "ssim": 0.7551801800727844
        },
        "Gaussian blur": {
          "psnr": 24.208377256761104,
          "ssim": 0.6772339940071106
        },
        "Median": {
          "psnr": 23.5765131753308,
          "ssim": 0.5895689725875854
        },
        "Non-local means": {
          "psnr": 27.209459119243466,
          "ssim": 0.7370703816413879
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.48101605672009,
          "ssim": 0.3997149169445038,
          "loss": null,
          "seconds": 0.01229821890592575
        },
        {
          "step": 25,
          "psnr": 22.198943775400643,
          "ssim": 0.4643746316432953,
          "loss": 0.009467818774282932,
          "seconds": 0.14212672226130962
        },
        {
          "step": 100,
          "psnr": 26.39203473140956,
          "ssim": 0.6827364563941956,
          "loss": 0.007267095614224672,
          "seconds": 0.4739019451662898
        },
        {
          "step": 250,
          "psnr": 26.730474609782554,
          "ssim": 0.7156426906585693,
          "loss": 0.006994148716330528,
          "seconds": 1.08449481241405
        },
        {
          "step": 500,
          "psnr": 26.688623318889775,
          "ssim": 0.7405089735984802,
          "loss": 0.006784534081816673,
          "seconds": 2.0958950147032738
        },
        {
          "step": 1000,
          "psnr": 26.43288147319069,
          "ssim": 0.7521390914916992,
          "loss": 0.006551213096827269,
          "seconds": 3.8148848060518503
        },
        {
          "step": 1500,
          "psnr": 26.288311247348055,
          "ssim": 0.7549786567687988,
          "loss": 0.006442500744014978,
          "seconds": 5.659321511164308
        },
        {
          "step": 2000,
          "psnr": 26.11246829424548,
          "ssim": 0.7551801800727844,
          "loss": 0.00635525630787015,
          "seconds": 7.597633539699018
        }
      ]
    },
    {
      "id": "benchmark-18-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "18",
      "name": "Kodak 18",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.714873192831874,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.159228427894147,
          "ssim": 0.21672557294368744
        },
        "ZS-N2N": {
          "psnr": 23.280114976104407,
          "ssim": 0.5928999781608582
        },
        "Gaussian blur": {
          "psnr": 21.830530564013614,
          "ssim": 0.4775516092777252
        },
        "Median": {
          "psnr": 20.343741447135244,
          "ssim": 0.37066754698753357
        },
        "Non-local means": {
          "psnr": 23.774068924887928,
          "ssim": 0.5940283536911011
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 15.159228427894147,
          "ssim": 0.21672557294368744,
          "loss": null,
          "seconds": 0.02658588532358408
        },
        {
          "step": 25,
          "psnr": 19.455658644125084,
          "ssim": 0.3458501398563385,
          "loss": 0.02249968983232975,
          "seconds": 0.23301171511411667
        },
        {
          "step": 100,
          "psnr": 22.748963830818226,
          "ssim": 0.5361234545707703,
          "loss": 0.018817424774169922,
          "seconds": 0.7771170837804675
        },
        {
          "step": 250,
          "psnr": 23.160416489516408,
          "ssim": 0.5739524364471436,
          "loss": 0.018401263281702995,
          "seconds": 1.8622118020430207
        },
        {
          "step": 500,
          "psnr": 23.353286731989762,
          "ssim": 0.5876662731170654,
          "loss": 0.018145214766263962,
          "seconds": 3.6332118092104793
        },
        {
          "step": 1000,
          "psnr": 23.402027348092197,
          "ssim": 0.592083215713501,
          "loss": 0.017856987193226814,
          "seconds": 6.939298220910132
        },
        {
          "step": 1500,
          "psnr": 23.345840725773193,
          "ssim": 0.5932169556617737,
          "loss": 0.01771734282374382,
          "seconds": 10.354140240699053
        },
        {
          "step": 2000,
          "psnr": 23.280114976104407,
          "ssim": 0.5928999781608582,
          "loss": 0.01759568229317665,
          "seconds": 13.714502693153918
        }
      ]
    },
    {
      "id": "benchmark-18-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "18",
      "name": "Kodak 18",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.343453992158175,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.512424589297101,
          "ssim": 0.25173795223236084
        },
        "ZS-N2N": {
          "psnr": 24.003127997166587,
          "ssim": 0.6358652710914612
        },
        "Gaussian blur": {
          "psnr": 22.64003507346601,
          "ssim": 0.5503692030906677
        },
        "Median": {
          "psnr": 20.61365893977755,
          "ssim": 0.41352614760398865
        },
        "Non-local means": {
          "psnr": 23.581362039940004,
          "ssim": 0.6301709413528442
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 15.512424589297101,
          "ssim": 0.25173795223236084,
          "loss": null,
          "seconds": 0.01905780751258135
        },
        {
          "step": 25,
          "psnr": 20.18471453856708,
          "ssim": 0.4015558063983917,
          "loss": 0.021885620430111885,
          "seconds": 0.18690312933176756
        },
        {
          "step": 100,
          "psnr": 23.58588567124471,
          "ssim": 0.5708218812942505,
          "loss": 0.018544074147939682,
          "seconds": 0.7276162030175328
        },
        {
          "step": 250,
          "psnr": 23.848325335509948,
          "ssim": 0.6008473038673401,
          "loss": 0.018103884533047676,
          "seconds": 1.8154514404013753
        },
        {
          "step": 500,
          "psnr": 24.004939135882317,
          "ssim": 0.6253209114074707,
          "loss": 0.01765032485127449,
          "seconds": 3.614980321377516
        },
        {
          "step": 1000,
          "psnr": 24.02889656454526,
          "ssim": 0.6325321197509766,
          "loss": 0.017163116484880447,
          "seconds": 7.121601109392941
        },
        {
          "step": 1500,
          "psnr": 24.030514362125327,
          "ssim": 0.636089563369751,
          "loss": 0.016927633434534073,
          "seconds": 10.72767734900117
        },
        {
          "step": 2000,
          "psnr": 24.003127997166587,
          "ssim": 0.6358652710914612,
          "loss": 0.01676163077354431,
          "seconds": 14.342993871308863
        }
      ]
    },
    {
      "id": "benchmark-18-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "18",
      "name": "Kodak 18",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.480307607911527,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 19.488403776647868,
          "ssim": 0.3965608775615692
        },
        "ZS-N2N": {
          "psnr": 25.905874476625467,
          "ssim": 0.7628548741340637
        },
        "Gaussian blur": {
          "psnr": 24.166759366634302,
          "ssim": 0.6824347376823425
        },
        "Median": {
          "psnr": 23.069215529769586,
          "ssim": 0.580110490322113
        },
        "Non-local means": {
          "psnr": 25.590146009298927,
          "ssim": 0.726163923740387
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 19.488403776647868,
          "ssim": 0.3965608775615692,
          "loss": null,
          "seconds": 0.01705804467201233
        },
        {
          "step": 25,
          "psnr": 21.927356474210203,
          "ssim": 0.481607049703598,
          "loss": 0.011202411726117134,
          "seconds": 0.19292838498950005
        },
        {
          "step": 100,
          "psnr": 26.10984084965907,
          "ssim": 0.6891563534736633,
          "loss": 0.008774570189416409,
          "seconds": 0.7488379571586847
        },
        {
          "step": 250,
          "psnr": 26.226065117225687,
          "ssim": 0.7073456645011902,
          "loss": 0.008567576296627522,
          "seconds": 1.8502189591526985
        },
        {
          "step": 500,
          "psnr": 26.297080388211093,
          "ssim": 0.7326107025146484,
          "loss": 0.008245046250522137,
          "seconds": 3.6622299132868648
        },
        {
          "step": 1000,
          "psnr": 26.145039092610403,
          "ssim": 0.7557878494262695,
          "loss": 0.007937490940093994,
          "seconds": 7.271550416946411
        },
        {
          "step": 1500,
          "psnr": 26.02749276285513,
          "ssim": 0.760208785533905,
          "loss": 0.007795903831720352,
          "seconds": 10.863983131945133
        },
        {
          "step": 2000,
          "psnr": 25.905874476625467,
          "ssim": 0.7628548741340637,
          "loss": 0.007684723008424044,
          "seconds": 13.480028908699751
        }
      ]
    },
    {
      "id": "benchmark-18-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "18",
      "name": "Kodak 18",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.460539940744638,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 22.496601760544507,
          "ssim": 0.5199465155601501
        },
        "ZS-N2N": {
          "psnr": 27.008474317066277,
          "ssim": 0.8281930088996887
        },
        "Gaussian blur": {
          "psnr": 24.836672943545977,
          "ssim": 0.7563967704772949
        },
        "Median": {
          "psnr": 24.250761086626227,
          "ssim": 0.6833785176277161
        },
        "Non-local means": {
          "psnr": 27.296986873989564,
          "ssim": 0.7993840575218201
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 22.496601760544507,
          "ssim": 0.5199465155601501,
          "loss": null,
          "seconds": 0.015287247486412525
        },
        {
          "step": 25,
          "psnr": 23.85424741698734,
          "ssim": 0.5653936266899109,
          "loss": 0.0071979607455432415,
          "seconds": 0.190033670514822
        },
        {
          "step": 100,
          "psnr": 27.952220021806163,
          "ssim": 0.7653324007987976,
          "loss": 0.005569841247051954,
          "seconds": 0.7348591536283493
        },
        {
          "step": 250,
          "psnr": 27.996878996468627,
          "ssim": 0.7868685126304626,
          "loss": 0.005310508422553539,
          "seconds": 1.8372696079313755
        },
        {
          "step": 500,
          "psnr": 27.82085665986009,
          "ssim": 0.8058636784553528,
          "loss": 0.0050951093435287476,
          "seconds": 3.626343233510852
        },
        {
          "step": 1000,
          "psnr": 27.337103061073012,
          "ssim": 0.8219871520996094,
          "loss": 0.004907136783003807,
          "seconds": 7.213602416217327
        },
        {
          "step": 1500,
          "psnr": 27.190972064393183,
          "ssim": 0.8272448182106018,
          "loss": 0.004695157054811716,
          "seconds": 10.81132127251476
        },
        {
          "step": 2000,
          "psnr": 27.008474317066277,
          "ssim": 0.8281930088996887,
          "loss": 0.004602575208991766,
          "seconds": 14.460292872041464
        }
      ]
    },
    {
      "id": "benchmark-19-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "19",
      "name": "Kodak 19",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.417190012522042,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.176613730255113,
          "ssim": 0.7367622256278992
        },
        "ZS-N2N": {
          "psnr": 33.605754646714495,
          "ssim": 0.8994585871696472
        },
        "Gaussian blur": {
          "psnr": 26.010775675951532,
          "ssim": 0.7840054631233215
        },
        "Median": {
          "psnr": 25.414545545776814,
          "ssim": 0.7341919541358948
        },
        "Non-local means": {
          "psnr": 32.762190592162625,
          "ssim": 0.8994591236114502
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.176613730255113,
          "ssim": 0.7367622256278992,
          "loss": null,
          "seconds": 0.026676593348383904
        },
        {
          "step": 25,
          "psnr": 27.563009910771793,
          "ssim": 0.7405540347099304,
          "loss": 0.0024112602695822716,
          "seconds": 0.2178903529420495
        },
        {
          "step": 100,
          "psnr": 29.8328145182389,
          "ssim": 0.7895424962043762,
          "loss": 0.0018708929419517517,
          "seconds": 0.7743972092866898
        },
        {
          "step": 250,
          "psnr": 32.655070735326774,
          "ssim": 0.873769998550415,
          "loss": 0.0015984632773324847,
          "seconds": 1.8886329960078
        },
        {
          "step": 500,
          "psnr": 32.42085003441671,
          "ssim": 0.8914245963096619,
          "loss": 0.0016478076577186584,
          "seconds": 3.6720333844423294
        },
        {
          "step": 1000,
          "psnr": 33.477323643335886,
          "ssim": 0.8949874043464661,
          "loss": 0.0015291058225557208,
          "seconds": 7.213263154029846
        },
        {
          "step": 1500,
          "psnr": 33.53647751148692,
          "ssim": 0.8969305157661438,
          "loss": 0.0015207702526822686,
          "seconds": 10.769340867176652
        },
        {
          "step": 2000,
          "psnr": 33.605754646714495,
          "ssim": 0.8994585871696472,
          "loss": 0.0015122964978218079,
          "seconds": 14.416680936701596
        }
      ]
    },
    {
      "id": "benchmark-19-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "19",
      "name": "Kodak 19",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 11.451729140244424,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.330271645892996,
          "ssim": 0.4469344913959503
        },
        "ZS-N2N": {
          "psnr": 28.424239416800262,
          "ssim": 0.7726954817771912
        },
        "Gaussian blur": {
          "psnr": 24.753124624530543,
          "ssim": 0.6488687992095947
        },
        "Median": {
          "psnr": 23.554868006963563,
          "ssim": 0.5525735020637512
        },
        "Non-local means": {
          "psnr": 28.350758798592004,
          "ssim": 0.786410391330719
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.330271645892996,
          "ssim": 0.4469344913959503,
          "loss": null,
          "seconds": 0.020808329805731773
        },
        {
          "step": 25,
          "psnr": 21.39398065998042,
          "ssim": 0.48392924666404724,
          "loss": 0.009122071787714958,
          "seconds": 0.11862999945878983
        },
        {
          "step": 100,
          "psnr": 26.726259104050015,
          "ssim": 0.6867020130157471,
          "loss": 0.0064184959046542645,
          "seconds": 0.41809009946882725
        },
        {
          "step": 250,
          "psnr": 27.356958599438656,
          "ssim": 0.7163100838661194,
          "loss": 0.006258037872612476,
          "seconds": 1.3257719604298472
        },
        {
          "step": 500,
          "psnr": 27.581543857579934,
          "ssim": 0.7227559089660645,
          "loss": 0.00615994306281209,
          "seconds": 2.1037237653508782
        },
        {
          "step": 1000,
          "psnr": 27.97000934311701,
          "ssim": 0.7445573210716248,
          "loss": 0.006037523504346609,
          "seconds": 4.4704630468040705
        },
        {
          "step": 1500,
          "psnr": 28.243209847986044,
          "ssim": 0.760336697101593,
          "loss": 0.005963309668004513,
          "seconds": 7.8524364326149225
        },
        {
          "step": 2000,
          "psnr": 28.424239416800262,
          "ssim": 0.7726954817771912,
          "loss": 0.0058990465477108955,
          "seconds": 11.451468185521662
        }
      ]
    },
    {
      "id": "benchmark-19-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "19",
      "name": "Kodak 19",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.36994022410363,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.63343399674331,
          "ssim": 0.24312318861484528
        },
        "ZS-N2N": {
          "psnr": 24.299514652135624,
          "ssim": 0.6146177649497986
        },
        "Gaussian blur": {
          "psnr": 22.045417662863148,
          "ssim": 0.46545469760894775
        },
        "Median": {
          "psnr": 20.292761288587407,
          "ssim": 0.3623698949813843
        },
        "Non-local means": {
          "psnr": 24.162047479749255,
          "ssim": 0.6105336546897888
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.63343399674331,
          "ssim": 0.24312318861484528,
          "loss": null,
          "seconds": 0.02459032367914915
        },
        {
          "step": 25,
          "psnr": 18.081977541320988,
          "ssim": 0.3392537534236908,
          "loss": 0.0261395163834095,
          "seconds": 0.21775491442531347
        },
        {
          "step": 100,
          "psnr": 23.299714073091046,
          "ssim": 0.5516088008880615,
          "loss": 0.02025681547820568,
          "seconds": 0.6682163514196873
        },
        {
          "step": 250,
          "psnr": 23.55053228439829,
          "ssim": 0.5639180541038513,
          "loss": 0.02004990540444851,
          "seconds": 1.6030279686674476
        },
        {
          "step": 500,
          "psnr": 23.533114845973277,
          "ssim": 0.5814242959022522,
          "loss": 0.01984040066599846,
          "seconds": 3.41441563423723
        },
        {
          "step": 1000,
          "psnr": 24.096933548201577,
          "ssim": 0.606905460357666,
          "loss": 0.019554417580366135,
          "seconds": 7.134319159202278
        },
        {
          "step": 1500,
          "psnr": 24.230374176552427,
          "ssim": 0.6116519570350647,
          "loss": 0.019454214721918106,
          "seconds": 10.747773951850832
        },
        {
          "step": 2000,
          "psnr": 24.299514652135624,
          "ssim": 0.6146177649497986,
          "loss": 0.019353972747921944,
          "seconds": 14.369684196077287
        }
      ]
    },
    {
      "id": "benchmark-19-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "19",
      "name": "Kodak 19",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.38343247026205,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 12.391344641350763,
          "ssim": 0.18074017763137817
        },
        "ZS-N2N": {
          "psnr": 23.412424273564895,
          "ssim": 0.5506198406219482
        },
        "Gaussian blur": {
          "psnr": 21.07423400120485,
          "ssim": 0.4167390763759613
        },
        "Median": {
          "psnr": 18.788302264563214,
          "ssim": 0.3040560781955719
        },
        "Non-local means": {
          "psnr": 22.204432707646777,
          "ssim": 0.5484462380409241
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 12.391344641350763,
          "ssim": 0.18074017763137817,
          "loss": null,
          "seconds": 0.01878345850855112
        },
        {
          "step": 25,
          "psnr": 17.9202137230044,
          "ssim": 0.32195061445236206,
          "loss": 0.04003293067216873,
          "seconds": 0.20868295151740313
        },
        {
          "step": 100,
          "psnr": 22.762375106390998,
          "ssim": 0.5157796740531921,
          "loss": 0.03338040038943291,
          "seconds": 0.7706019300967455
        },
        {
          "step": 250,
          "psnr": 22.805566232207582,
          "ssim": 0.5200583934783936,
          "loss": 0.03316308557987213,
          "seconds": 1.867425742559135
        },
        {
          "step": 500,
          "psnr": 23.035259786371505,
          "ssim": 0.5263910889625549,
          "loss": 0.032916270196437836,
          "seconds": 3.6624464578926563
        },
        {
          "step": 1000,
          "psnr": 23.108364527749377,
          "ssim": 0.5451509356498718,
          "loss": 0.03267049416899681,
          "seconds": 7.232752233743668
        },
        {
          "step": 1500,
          "psnr": 23.39268251479978,
          "ssim": 0.5493127703666687,
          "loss": 0.03233993053436279,
          "seconds": 10.7961296280846
        },
        {
          "step": 2000,
          "psnr": 23.412424273564895,
          "ssim": 0.5506198406219482,
          "loss": 0.032235901802778244,
          "seconds": 14.383149567060173
        }
      ]
    },
    {
      "id": "benchmark-19-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "19",
      "name": "Kodak 19",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.129995507188141,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 16.404551214451708,
          "ssim": 0.3037460148334503
        },
        "ZS-N2N": {
          "psnr": 26.163823945005266,
          "ssim": 0.6849994659423828
        },
        "Gaussian blur": {
          "psnr": 23.433685455071714,
          "ssim": 0.552155077457428
        },
        "Median": {
          "psnr": 21.644420077154276,
          "ssim": 0.4379845857620239
        },
        "Non-local means": {
          "psnr": 25.451846882400094,
          "ssim": 0.6896269917488098
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 16.404551214451708,
          "ssim": 0.3037460148334503,
          "loss": null,
          "seconds": 0.015989099629223347
        },
        {
          "step": 25,
          "psnr": 19.04705970326337,
          "ssim": 0.3792911469936371,
          "loss": 0.019485240802168846,
          "seconds": 0.15887283626943827
        },
        {
          "step": 100,
          "psnr": 24.99171273401818,
          "ssim": 0.6228489875793457,
          "loss": 0.014184758998453617,
          "seconds": 0.6985929748043418
        },
        {
          "step": 250,
          "psnr": 25.020819893027824,
          "ssim": 0.6314591765403748,
          "loss": 0.01413390040397644,
          "seconds": 1.787134312093258
        },
        {
          "step": 500,
          "psnr": 25.456257415533653,
          "ssim": 0.6445889472961426,
          "loss": 0.013888980261981487,
          "seconds": 3.63192280754447
        },
        {
          "step": 1000,
          "psnr": 25.537976883845886,
          "ssim": 0.6642112135887146,
          "loss": 0.01387625653296709,
          "seconds": 7.186438165605068
        },
        {
          "step": 1500,
          "psnr": 26.004532337532105,
          "ssim": 0.675323486328125,
          "loss": 0.013520817272365093,
          "seconds": 10.584302467294037
        },
        {
          "step": 2000,
          "psnr": 26.163823945005266,
          "ssim": 0.6849994659423828,
          "loss": 0.013404905796051025,
          "seconds": 14.129736496135592
        }
      ]
    },
    {
      "id": "benchmark-19-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "19",
      "name": "Kodak 19",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.49841574113816,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 19.387571721710763,
          "ssim": 0.41432133316993713
        },
        "ZS-N2N": {
          "psnr": 28.118806151216447,
          "ssim": 0.7589777112007141
        },
        "Gaussian blur": {
          "psnr": 24.61579811476277,
          "ssim": 0.6419151425361633
        },
        "Median": {
          "psnr": 23.256269176264176,
          "ssim": 0.5392100811004639
        },
        "Non-local means": {
          "psnr": 27.84019848718924,
          "ssim": 0.7801153063774109
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 19.387571721710763,
          "ssim": 0.41432133316993713,
          "loss": null,
          "seconds": 0.017302720807492733
        },
        {
          "step": 25,
          "psnr": 21.12142672249981,
          "ssim": 0.47014307975769043,
          "loss": 0.010877449065446854,
          "seconds": 0.1997291138395667
        },
        {
          "step": 100,
          "psnr": 26.556557126345233,
          "ssim": 0.6878247261047363,
          "loss": 0.007758185267448425,
          "seconds": 0.750352842733264
        },
        {
          "step": 250,
          "psnr": 27.113236055921035,
          "ssim": 0.7121375203132629,
          "loss": 0.007557781878858805,
          "seconds": 1.8421599306166172
        },
        {
          "step": 500,
          "psnr": 27.333734431717826,
          "ssim": 0.7236709594726562,
          "loss": 0.007475565653294325,
          "seconds": 3.6263398453593254
        },
        {
          "step": 1000,
          "psnr": 27.709852559351077,
          "ssim": 0.7440356612205505,
          "loss": 0.007346587721258402,
          "seconds": 7.280317837372422
        },
        {
          "step": 1500,
          "psnr": 27.901669589037567,
          "ssim": 0.7514860033988953,
          "loss": 0.0072752139531075954,
          "seconds": 10.857502097263932
        },
        {
          "step": 2000,
          "psnr": 28.118806151216447,
          "ssim": 0.7589777112007141,
          "loss": 0.007186170667409897,
          "seconds": 14.49810479953885
        }
      ]
    },
    {
      "id": "benchmark-20-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "20",
      "name": "Aircraft",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.75970186945051,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 29.050420942720237,
          "ssim": 0.655974805355072
        },
        "ZS-N2N": {
          "psnr": 33.59613491170305,
          "ssim": 0.883532702922821
        },
        "Gaussian blur": {
          "psnr": 28.604672213955403,
          "ssim": 0.8759713172912598
        },
        "Median": {
          "psnr": 28.847105332484663,
          "ssim": 0.838625967502594
        },
        "Non-local means": {
          "psnr": 34.22420771564048,
          "ssim": 0.9389790892601013
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 29.050420942720237,
          "ssim": 0.655974805355072,
          "loss": null,
          "seconds": 0.019857200793921947,
          "image": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 28.264627984307037,
          "ssim": 0.6760458946228027,
          "loss": 0.002271435922011733,
          "seconds": 0.24187655746936798,
          "image": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.660349671037455,
          "ssim": 0.6917543411254883,
          "loss": 0.0017832645680755377,
          "seconds": 0.871110294945538,
          "image": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.16311730850991,
          "ssim": 0.7643538117408752,
          "loss": 0.0015780722023919225,
          "seconds": 2.0071250684559345,
          "image": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 33.14588427451564,
          "ssim": 0.8547480702400208,
          "loss": 0.001426342991180718,
          "seconds": 3.843699178658426,
          "image": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.97807026655764,
          "ssim": 0.869975745677948,
          "loss": 0.0013875126605853438,
          "seconds": 7.431831168010831,
          "image": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 33.4365372134865,
          "ssim": 0.876634418964386,
          "loss": 0.0013645857106894255,
          "seconds": 11.096466832794249,
          "image": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 33.59613491170305,
          "ssim": 0.883532702922821,
          "loss": 0.0013441976625472307,
          "seconds": 14.680976665578783,
          "image": "assets/generated/benchmark-20-gaussian-10-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-20-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "20",
      "name": "Aircraft",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.595197847113013,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 21.44782121291019,
          "ssim": 0.32680001854896545
        },
        "ZS-N2N": {
          "psnr": 28.45796161539097,
          "ssim": 0.8276165127754211
        },
        "Gaussian blur": {
          "psnr": 26.108838115263797,
          "ssim": 0.713245689868927
        },
        "Median": {
          "psnr": 25.989714879928215,
          "ssim": 0.6075559258460999
        },
        "Non-local means": {
          "psnr": 27.867606378502956,
          "ssim": 0.8809699416160583
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 21.44782121291019,
          "ssim": 0.32680001854896545,
          "loss": null,
          "seconds": 0.020014754496514797,
          "image": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.578159562225668,
          "ssim": 0.3415381610393524,
          "loss": 0.007383907679468393,
          "seconds": 0.32130192685872316,
          "image": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 24.606421461722434,
          "ssim": 0.49336469173431396,
          "loss": 0.00557230319827795,
          "seconds": 0.9533229237422347,
          "image": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 27.16190413680069,
          "ssim": 0.6678174138069153,
          "loss": 0.004709216766059399,
          "seconds": 2.1559813460335135,
          "image": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 27.460566958201177,
          "ssim": 0.7111239433288574,
          "loss": 0.004589398857206106,
          "seconds": 4.063554673455656,
          "image": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 28.029872112039854,
          "ssim": 0.785468578338623,
          "loss": 0.004423063714057207,
          "seconds": 7.717864870093763,
          "image": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 28.187543315044156,
          "ssim": 0.8117942810058594,
          "loss": 0.004360408987849951,
          "seconds": 11.38912620767951,
          "image": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 28.45796161539097,
          "ssim": 0.8276165127754211,
          "loss": 0.0043136063031852245,
          "seconds": 14.514153813943267,
          "image": "assets/generated/benchmark-20-gaussian-25-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-20-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "20",
      "name": "Aircraft",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 15.12712193466723,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.908064219072227,
          "ssim": 0.16392949223518372
        },
        "ZS-N2N": {
          "psnr": 23.006502139965228,
          "ssim": 0.686919629573822
        },
        "Gaussian blur": {
          "psnr": 21.980685493963467,
          "ssim": 0.48176565766334534
        },
        "Median": {
          "psnr": 21.987220093661865,
          "ssim": 0.36760661005973816
        },
        "Non-local means": {
          "psnr": 22.950955671757335,
          "ssim": 0.7843665480613708
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 15.908064219072227,
          "ssim": 0.16392949223518372,
          "loss": null,
          "seconds": 0.016804473474621773,
          "image": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 17.436765844255852,
          "ssim": 0.2042817324399948,
          "loss": 0.02021225169301033,
          "seconds": 0.2608753424137831,
          "image": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 22.23577542636192,
          "ssim": 0.5114802718162537,
          "loss": 0.014060623943805695,
          "seconds": 0.9606995368376374,
          "image": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 22.55949811102328,
          "ssim": 0.5509869456291199,
          "loss": 0.013710019178688526,
          "seconds": 2.1713903434574604,
          "image": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 22.795200582548787,
          "ssim": 0.5869554877281189,
          "loss": 0.01352714840322733,
          "seconds": 4.045982327312231,
          "image": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 23.093718440607116,
          "ssim": 0.6562569737434387,
          "loss": 0.013281338848173618,
          "seconds": 7.683447130955756,
          "image": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 22.879333521142694,
          "ssim": 0.6776478290557861,
          "loss": 0.013171466998755932,
          "seconds": 11.346544967964292,
          "image": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 23.006502139965228,
          "ssim": 0.686919629573822,
          "loss": 0.013091113418340683,
          "seconds": 15.053107909858227,
          "image": "assets/generated/benchmark-20-gaussian-50-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-20-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "20",
      "name": "Aircraft",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 15.354202140122652,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 11.390136894981886,
          "ssim": 0.12639737129211426
        },
        "ZS-N2N": {
          "psnr": 25.646885224270314,
          "ssim": 0.6701605916023254
        },
        "Gaussian blur": {
          "psnr": 22.12596991561846,
          "ssim": 0.3889979422092438
        },
        "Median": {
          "psnr": 19.55972749465415,
          "ssim": 0.2710663974285126
        },
        "Non-local means": {
          "psnr": 19.5669417386692,
          "ssim": 0.5643889307975769
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 11.390136894981886,
          "ssim": 0.12639737129211426,
          "loss": null,
          "seconds": 0.012578742578625679,
          "image": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 17.58173900403923,
          "ssim": 0.2195236086845398,
          "loss": 0.05162028968334198,
          "seconds": 0.27563756238669157,
          "image": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 24.091723425863517,
          "ssim": 0.4821039140224457,
          "loss": 0.04036493971943855,
          "seconds": 0.9499942548573017,
          "image": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 24.57917588985035,
          "ssim": 0.5235578417778015,
          "loss": 0.03968232870101929,
          "seconds": 2.112387861125171,
          "image": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 25.078449562459724,
          "ssim": 0.6189491152763367,
          "loss": 0.03943696245551109,
          "seconds": 3.9933492550626397,
          "image": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 25.48005036401559,
          "ssim": 0.6333405375480652,
          "loss": 0.03860870376229286,
          "seconds": 7.665071127936244,
          "image": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 25.584614347191227,
          "ssim": 0.6494937539100647,
          "loss": 0.03848544508218765,
          "seconds": 11.369662185199559,
          "image": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 25.646885224270314,
          "ssim": 0.6701605916023254,
          "loss": 0.03844952955842018,
          "seconds": 15.080058548599482,
          "image": "assets/generated/benchmark-20-poisson-10-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-20-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "20",
      "name": "Aircraft",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.578217510133982,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 15.377865750208128,
          "ssim": 0.1997169703245163
        },
        "ZS-N2N": {
          "psnr": 27.96677151099101,
          "ssim": 0.7447717785835266
        },
        "Gaussian blur": {
          "psnr": 24.909157464543487,
          "ssim": 0.5369505882263184
        },
        "Median": {
          "psnr": 22.99744850287074,
          "ssim": 0.42177924513816833
        },
        "Non-local means": {
          "psnr": 24.129750937200992,
          "ssim": 0.8200586438179016
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 15.377865750208128,
          "ssim": 0.1997169703245163,
          "loss": null,
          "seconds": 0.016486015170812607,
          "image": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 19.17916633964484,
          "ssim": 0.26761212944984436,
          "loss": 0.02525954693555832,
          "seconds": 0.1618383415043354,
          "image": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 26.11188418849303,
          "ssim": 0.5762788653373718,
          "loss": 0.01731880195438862,
          "seconds": 0.5607347805052996,
          "image": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 26.888217508809266,
          "ssim": 0.6406064629554749,
          "loss": 0.016750697046518326,
          "seconds": 1.6960862213745713,
          "image": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 27.37262873678248,
          "ssim": 0.6870004534721375,
          "loss": 0.016466593369841576,
          "seconds": 3.520064501091838,
          "image": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 27.676222717645977,
          "ssim": 0.7548312544822693,
          "loss": 0.01680513098835945,
          "seconds": 7.161525497213006,
          "image": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 27.9015214574708,
          "ssim": 0.7377508282661438,
          "loss": 0.01612771302461624,
          "seconds": 10.804485916160047,
          "image": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 27.96677151099101,
          "ssim": 0.7447717785835266,
          "loss": 0.0160442516207695,
          "seconds": 14.412923289462924,
          "image": "assets/generated/benchmark-20-poisson-25-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-20-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "20",
      "name": "Aircraft",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.314061530865729,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 18.38041052011701,
          "ssim": 0.26647353172302246
        },
        "ZS-N2N": {
          "psnr": 30.156673351034108,
          "ssim": 0.8237259984016418
        },
        "Gaussian blur": {
          "psnr": 26.513337177026763,
          "ssim": 0.6443304419517517
        },
        "Median": {
          "psnr": 25.12223790804123,
          "ssim": 0.5410252213478088
        },
        "Non-local means": {
          "psnr": 26.047616194554074,
          "ssim": 0.8211587071418762
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 18.38041052011701,
          "ssim": 0.26647353172302246,
          "loss": null,
          "seconds": 0.017583456821739674,
          "image": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 20.932195239803313,
          "ssim": 0.3268061578273773,
          "loss": 0.01434374414384365,
          "seconds": 0.24618969857692719,
          "image": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 26.805177063309834,
          "ssim": 0.5827481150627136,
          "loss": 0.009628317318856716,
          "seconds": 0.9030454568564892,
          "image": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 28.372619383197936,
          "ssim": 0.6760925650596619,
          "loss": 0.009014695882797241,
          "seconds": 2.0812407759949565,
          "image": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 29.38843848020892,
          "ssim": 0.761803925037384,
          "loss": 0.008669260889291763,
          "seconds": 3.97080712672323,
          "image": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 29.932265118718114,
          "ssim": 0.8055936694145203,
          "loss": 0.008497094735503197,
          "seconds": 7.653214760124683,
          "image": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 30.070803676858535,
          "ssim": 0.8172269463539124,
          "loss": 0.008444392122328281,
          "seconds": 11.294342732988298,
          "image": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 30.156673351034108,
          "ssim": 0.8237259984016418,
          "loss": 0.008398645557463169,
          "seconds": 14.262768584303558,
          "image": "assets/generated/benchmark-20-poisson-50-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-21-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "21",
      "name": "Kodak 21",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 10.041510702110827,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.23199407563112,
          "ssim": 0.708811342716217
        },
        "ZS-N2N": {
          "psnr": 32.923553944328965,
          "ssim": 0.8962257504463196
        },
        "Gaussian blur": {
          "psnr": 26.534627035351548,
          "ssim": 0.8181273937225342
        },
        "Median": {
          "psnr": 26.238109943504618,
          "ssim": 0.7801101803779602
        },
        "Non-local means": {
          "psnr": 31.99517991471417,
          "ssim": 0.9016616344451904
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.23199407563112,
          "ssim": 0.708811342716217,
          "loss": null,
          "seconds": 0.026870830915868282
        },
        {
          "step": 25,
          "psnr": 27.703971458906974,
          "ssim": 0.7176626324653625,
          "loss": 0.0028803511522710323,
          "seconds": 0.2274534096941352
        },
        {
          "step": 100,
          "psnr": 29.658752341467796,
          "ssim": 0.7641943097114563,
          "loss": 0.00231746188364923,
          "seconds": 0.7817753469571471
        },
        {
          "step": 250,
          "psnr": 31.894371181831346,
          "ssim": 0.8489325046539307,
          "loss": 0.0020813129376620054,
          "seconds": 1.896912643685937
        },
        {
          "step": 500,
          "psnr": 32.52001055345411,
          "ssim": 0.8678419589996338,
          "loss": 0.00202538282610476,
          "seconds": 3.322795863263309
        },
        {
          "step": 1000,
          "psnr": 32.718441034778905,
          "ssim": 0.878886878490448,
          "loss": 0.0019808646757155657,
          "seconds": 5.636061278171837
        },
        {
          "step": 1500,
          "psnr": 32.841149490878884,
          "ssim": 0.8876002430915833,
          "loss": 0.0019540709909051657,
          "seconds": 8.07553188689053
        },
        {
          "step": 2000,
          "psnr": 32.923553944328965,
          "ssim": 0.8962257504463196,
          "loss": 0.0019270668271929026,
          "seconds": 10.041338675655425
        }
      ]
    },
    {
      "id": "benchmark-21-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "21",
      "name": "Kodak 21",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.134466947056353,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.33507936724652,
          "ssim": 0.4196253716945648
        },
        "ZS-N2N": {
          "psnr": 28.180229041641475,
          "ssim": 0.8036380410194397
        },
        "Gaussian blur": {
          "psnr": 25.11762934210125,
          "ssim": 0.6689057350158691
        },
        "Median": {
          "psnr": 24.08195495495106,
          "ssim": 0.5807661414146423
        },
        "Non-local means": {
          "psnr": 27.378611400049238,
          "ssim": 0.8075433373451233
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.33507936724652,
          "ssim": 0.4196253716945648,
          "loss": null,
          "seconds": 0.012451522052288055
        },
        {
          "step": 25,
          "psnr": 21.47792499319817,
          "ssim": 0.46090325713157654,
          "loss": 0.00950333010405302,
          "seconds": 0.1403223006054759
        },
        {
          "step": 100,
          "psnr": 26.324824432546734,
          "ssim": 0.6535425782203674,
          "loss": 0.007032223977148533,
          "seconds": 0.6594435758888721
        },
        {
          "step": 250,
          "psnr": 26.907202297100447,
          "ssim": 0.6850230693817139,
          "loss": 0.006777810398489237,
          "seconds": 1.376675850711763
        },
        {
          "step": 500,
          "psnr": 27.455557100353552,
          "ssim": 0.737544059753418,
          "loss": 0.00660279206931591,
          "seconds": 2.9582605585455894
        },
        {
          "step": 1000,
          "psnr": 28.008418297588555,
          "ssim": 0.7894629836082458,
          "loss": 0.006429778877645731,
          "seconds": 5.929556412622333
        },
        {
          "step": 1500,
          "psnr": 28.133005239906147,
          "ssim": 0.7982495427131653,
          "loss": 0.006377652753144503,
          "seconds": 9.523690104484558
        },
        {
          "step": 2000,
          "psnr": 28.180229041641475,
          "ssim": 0.8036380410194397,
          "loss": 0.006335349753499031,
          "seconds": 13.134164171293378
        }
      ]
    },
    {
      "id": "benchmark-21-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "21",
      "name": "Kodak 21",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.020425733178854,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.619582222726844,
          "ssim": 0.22793398797512054
        },
        "ZS-N2N": {
          "psnr": 23.84554968603141,
          "ssim": 0.633485734462738
        },
        "Gaussian blur": {
          "psnr": 22.223521622977245,
          "ssim": 0.47357413172721863
        },
        "Median": {
          "psnr": 20.55333014527506,
          "ssim": 0.37670230865478516
        },
        "Non-local means": {
          "psnr": 23.63374960862179,
          "ssim": 0.6415722966194153
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.619582222726844,
          "ssim": 0.22793398797512054,
          "loss": null,
          "seconds": 0.02056752983480692
        },
        {
          "step": 25,
          "psnr": 18.24644156958153,
          "ssim": 0.3281167447566986,
          "loss": 0.026316460222005844,
          "seconds": 0.20685606356710196
        },
        {
          "step": 100,
          "psnr": 22.93190080522947,
          "ssim": 0.5288390517234802,
          "loss": 0.020942451432347298,
          "seconds": 0.7645625732839108
        },
        {
          "step": 250,
          "psnr": 23.129003595845926,
          "ssim": 0.5539177060127258,
          "loss": 0.020687080919742584,
          "seconds": 1.8533531250432134
        },
        {
          "step": 500,
          "psnr": 23.422997819282987,
          "ssim": 0.5860691666603088,
          "loss": 0.020372683182358742,
          "seconds": 3.4836812084540725
        },
        {
          "step": 1000,
          "psnr": 23.69779863746741,
          "ssim": 0.6158178448677063,
          "loss": 0.020046545192599297,
          "seconds": 6.987643674015999
        },
        {
          "step": 1500,
          "psnr": 23.805847199826946,
          "ssim": 0.6272372603416443,
          "loss": 0.019884463399648666,
          "seconds": 10.484394298866391
        },
        {
          "step": 2000,
          "psnr": 23.84554968603141,
          "ssim": 0.633485734462738,
          "loss": 0.019770722836256027,
          "seconds": 14.020174794830382
        }
      ]
    },
    {
      "id": "benchmark-21-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "21",
      "name": "Kodak 21",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.052327212877572,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 12.832105440934793,
          "ssim": 0.2028150111436844
        },
        "ZS-N2N": {
          "psnr": 23.75045487709069,
          "ssim": 0.5832117199897766
        },
        "Gaussian blur": {
          "psnr": 21.543607298659317,
          "ssim": 0.43244269490242004
        },
        "Median": {
          "psnr": 19.23268432049601,
          "ssim": 0.3311549127101898
        },
        "Non-local means": {
          "psnr": 22.0315401618074,
          "ssim": 0.5703778862953186
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 12.832105440934793,
          "ssim": 0.2028150111436844,
          "loss": null,
          "seconds": 0.016869437880814075
        },
        {
          "step": 25,
          "psnr": 18.03057059534247,
          "ssim": 0.327918142080307,
          "loss": 0.037121135741472244,
          "seconds": 0.1836055787280202
        },
        {
          "step": 100,
          "psnr": 22.791708420636105,
          "ssim": 0.4989449083805084,
          "loss": 0.030984219163656235,
          "seconds": 0.742293193936348
        },
        {
          "step": 250,
          "psnr": 23.176772103571288,
          "ssim": 0.5314026474952698,
          "loss": 0.030549224466085434,
          "seconds": 1.842933059670031
        },
        {
          "step": 500,
          "psnr": 23.469676205277985,
          "ssim": 0.5600625872612,
          "loss": 0.030148306861519814,
          "seconds": 3.6591521138325334
        },
        {
          "step": 1000,
          "psnr": 23.617618587930394,
          "ssim": 0.5724428296089172,
          "loss": 0.029734808951616287,
          "seconds": 7.2288901107385755
        },
        {
          "step": 1500,
          "psnr": 23.71710080978982,
          "ssim": 0.578336238861084,
          "loss": 0.029523400589823723,
          "seconds": 10.472824230790138
        },
        {
          "step": 2000,
          "psnr": 23.75045487709069,
          "ssim": 0.5832117199897766,
          "loss": 0.02937864325940609,
          "seconds": 14.052080735564232
        }
      ]
    },
    {
      "id": "benchmark-21-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "21",
      "name": "Kodak 21",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.631253207102418,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 16.810849272026644,
          "ssim": 0.32049527764320374
        },
        "ZS-N2N": {
          "psnr": 26.606407789977165,
          "ssim": 0.7293351292610168
        },
        "Gaussian blur": {
          "psnr": 23.932462601875937,
          "ssim": 0.5616534352302551
        },
        "Median": {
          "psnr": 22.22536279097706,
          "ssim": 0.4605831205844879
        },
        "Non-local means": {
          "psnr": 24.93777841605418,
          "ssim": 0.7027493119239807
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 16.810849272026644,
          "ssim": 0.32049527764320374,
          "loss": null,
          "seconds": 0.017516372725367546
        },
        {
          "step": 25,
          "psnr": 19.650439077998357,
          "ssim": 0.3967704772949219,
          "loss": 0.01808636635541916,
          "seconds": 0.20067087281495333
        },
        {
          "step": 100,
          "psnr": 25.011691810722066,
          "ssim": 0.5950011610984802,
          "loss": 0.0136595843359828,
          "seconds": 0.74771480076015
        },
        {
          "step": 250,
          "psnr": 25.5161284153257,
          "ssim": 0.6283047795295715,
          "loss": 0.013348671607673168,
          "seconds": 1.8552906773984432
        },
        {
          "step": 500,
          "psnr": 26.034621672317098,
          "ssim": 0.6769651770591736,
          "loss": 0.013134785927832127,
          "seconds": 3.7062640199437737
        },
        {
          "step": 1000,
          "psnr": 26.29520699709615,
          "ssim": 0.709465742111206,
          "loss": 0.012861812487244606,
          "seconds": 7.345860257744789
        },
        {
          "step": 1500,
          "psnr": 26.509157874285073,
          "ssim": 0.7199785113334656,
          "loss": 0.012715118937194347,
          "seconds": 11.011510248295963
        },
        {
          "step": 2000,
          "psnr": 26.606407789977165,
          "ssim": 0.7293351292610168,
          "loss": 0.01261731144040823,
          "seconds": 14.631005152128637
        }
      ]
    },
    {
      "id": "benchmark-21-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "21",
      "name": "Kodak 21",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 11.527369464747608,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 19.83209408300828,
          "ssim": 0.4172985851764679
        },
        "ZS-N2N": {
          "psnr": 28.727597090528047,
          "ssim": 0.8013830184936523
        },
        "Gaussian blur": {
          "psnr": 25.188478683918216,
          "ssim": 0.6567718982696533
        },
        "Median": {
          "psnr": 23.932858238940646,
          "ssim": 0.5653333067893982
        },
        "Non-local means": {
          "psnr": 27.02598517899652,
          "ssim": 0.7939589023590088
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 19.83209408300828,
          "ssim": 0.4172985851764679,
          "loss": null,
          "seconds": 0.01253523025661707
        },
        {
          "step": 25,
          "psnr": 21.473945533690735,
          "ssim": 0.46715760231018066,
          "loss": 0.010404710657894611,
          "seconds": 0.1438095783814788
        },
        {
          "step": 100,
          "psnr": 26.60276462810055,
          "ssim": 0.6538522243499756,
          "loss": 0.007621347904205322,
          "seconds": 0.4835638143122196
        },
        {
          "step": 250,
          "psnr": 27.441661319409544,
          "ssim": 0.7014785408973694,
          "loss": 0.007317479699850082,
          "seconds": 1.2700278479605913
        },
        {
          "step": 500,
          "psnr": 28.184661462486574,
          "ssim": 0.7624377608299255,
          "loss": 0.0071194167248904705,
          "seconds": 2.2952841110527515
        },
        {
          "step": 1000,
          "psnr": 28.570869500845685,
          "ssim": 0.7916348576545715,
          "loss": 0.006991682108491659,
          "seconds": 4.941321530379355
        },
        {
          "step": 1500,
          "psnr": 28.674613701681075,
          "ssim": 0.7981240153312683,
          "loss": 0.0069458093494176865,
          "seconds": 7.977854729630053
        },
        {
          "step": 2000,
          "psnr": 28.727597090528047,
          "ssim": 0.8013830184936523,
          "loss": 0.006894972175359726,
          "seconds": 11.527084494940937
        }
      ]
    },
    {
      "id": "benchmark-22-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "22",
      "name": "Kodak 22",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 10.914759368635714,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.171990041017597,
          "ssim": 0.7299475073814392
        },
        "ZS-N2N": {
          "psnr": 33.10068292576438,
          "ssim": 0.8953399658203125
        },
        "Gaussian blur": {
          "psnr": 27.469850966401825,
          "ssim": 0.8073939681053162
        },
        "Median": {
          "psnr": 27.347080827750197,
          "ssim": 0.7635311484336853
        },
        "Non-local means": {
          "psnr": 31.922774660969186,
          "ssim": 0.8560302257537842
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.171990041017597,
          "ssim": 0.7299475073814392,
          "loss": null,
          "seconds": 0.01377862598747015
        },
        {
          "step": 25,
          "psnr": 28.071633230120682,
          "ssim": 0.7375101447105408,
          "loss": 0.0022872609551995993,
          "seconds": 0.14174998365342617
        },
        {
          "step": 100,
          "psnr": 29.908371732517978,
          "ssim": 0.7929951548576355,
          "loss": 0.0018935753032565117,
          "seconds": 0.5780071252956986
        },
        {
          "step": 250,
          "psnr": 32.46249640971668,
          "ssim": 0.8752449154853821,
          "loss": 0.001674010301940143,
          "seconds": 1.2114265551790595
        },
        {
          "step": 500,
          "psnr": 32.71235848926315,
          "ssim": 0.8821966052055359,
          "loss": 0.0016445411602035165,
          "seconds": 2.2483111498877406
        },
        {
          "step": 1000,
          "psnr": 32.988709399658944,
          "ssim": 0.8899524211883545,
          "loss": 0.001605145982466638,
          "seconds": 4.1823548302054405
        },
        {
          "step": 1500,
          "psnr": 33.06953072300415,
          "ssim": 0.8929616808891296,
          "loss": 0.001591045525856316,
          "seconds": 7.3562791449949145
        },
        {
          "step": 2000,
          "psnr": 33.10068292576438,
          "ssim": 0.8953399658203125,
          "loss": 0.0015787765150889754,
          "seconds": 10.91448527481407
        }
      ]
    },
    {
      "id": "benchmark-22-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "22",
      "name": "Kodak 22",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.396539781242609,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.308745947160904,
          "ssim": 0.3916874825954437
        },
        "ZS-N2N": {
          "psnr": 28.108648790070454,
          "ssim": 0.7468520998954773
        },
        "Gaussian blur": {
          "psnr": 25.78673646243782,
          "ssim": 0.6707388758659363
        },
        "Median": {
          "psnr": 24.747248713927164,
          "ssim": 0.5742366909980774
        },
        "Non-local means": {
          "psnr": 27.886663830714813,
          "ssim": 0.7121531367301941
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.308745947160904,
          "ssim": 0.3916874825954437,
          "loss": null,
          "seconds": 0.012283078394830227
        },
        {
          "step": 25,
          "psnr": 21.569092159812357,
          "ssim": 0.44118937849998474,
          "loss": 0.008929204195737839,
          "seconds": 0.16954803001135588
        },
        {
          "step": 100,
          "psnr": 26.687077287073016,
          "ssim": 0.6770702004432678,
          "loss": 0.006597135681658983,
          "seconds": 0.7154260938987136
        },
        {
          "step": 250,
          "psnr": 27.23308025017507,
          "ssim": 0.7022238373756409,
          "loss": 0.006411116104573011,
          "seconds": 1.8172166366130114
        },
        {
          "step": 500,
          "psnr": 27.56772139329406,
          "ssim": 0.7192762494087219,
          "loss": 0.006294898223131895,
          "seconds": 3.649794476106763
        },
        {
          "step": 1000,
          "psnr": 27.917200572847364,
          "ssim": 0.7352797389030457,
          "loss": 0.006170707754790783,
          "seconds": 7.234816577285528
        },
        {
          "step": 1500,
          "psnr": 28.03445265496917,
          "ssim": 0.7422440052032471,
          "loss": 0.006110758055001497,
          "seconds": 10.809334449470043
        },
        {
          "step": 2000,
          "psnr": 28.108648790070454,
          "ssim": 0.7468520998954773,
          "loss": 0.006060693878680468,
          "seconds": 14.396233148872852
        }
      ]
    },
    {
      "id": "benchmark-22-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "22",
      "name": "Kodak 22",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.38716861885041,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.774846288951053,
          "ssim": 0.19369007647037506
        },
        "ZS-N2N": {
          "psnr": 24.042973622637035,
          "ssim": 0.5690851807594299
        },
        "Gaussian blur": {
          "psnr": 22.68975037007451,
          "ssim": 0.4713557958602905
        },
        "Median": {
          "psnr": 20.82515662430293,
          "ssim": 0.3579111397266388
        },
        "Non-local means": {
          "psnr": 24.77412771510242,
          "ssim": 0.5855343341827393
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.774846288951053,
          "ssim": 0.19369007647037506,
          "loss": null,
          "seconds": 0.02392545435577631
        },
        {
          "step": 25,
          "psnr": 19.152249010814405,
          "ssim": 0.3234930634498596,
          "loss": 0.02393302321434021,
          "seconds": 0.2119968943297863
        },
        {
          "step": 100,
          "psnr": 23.206582872614376,
          "ssim": 0.5169646143913269,
          "loss": 0.019962770864367485,
          "seconds": 0.7686571842059493
        },
        {
          "step": 250,
          "psnr": 23.442161972313976,
          "ssim": 0.5443219542503357,
          "loss": 0.01961554028093815,
          "seconds": 1.8632259154692292
        },
        {
          "step": 500,
          "psnr": 23.774372263119446,
          "ssim": 0.5584485530853271,
          "loss": 0.019325489178299904,
          "seconds": 3.6404186030849814
        },
        {
          "step": 1000,
          "psnr": 23.92021370063858,
          "ssim": 0.5664339661598206,
          "loss": 0.01905936934053898,
          "seconds": 7.190086730755866
        },
        {
          "step": 1500,
          "psnr": 24.008101540793195,
          "ssim": 0.568673849105835,
          "loss": 0.018947653472423553,
          "seconds": 10.844613495282829
        },
        {
          "step": 2000,
          "psnr": 24.042973622637035,
          "ssim": 0.5690851807594299,
          "loss": 0.018837526440620422,
          "seconds": 14.38692008331418
        }
      ]
    },
    {
      "id": "benchmark-22-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "22",
      "name": "Kodak 22",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.606624640524387,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.166657752052183,
          "ssim": 0.19526620209217072
        },
        "ZS-N2N": {
          "psnr": 24.261526521869957,
          "ssim": 0.5816782116889954
        },
        "Gaussian blur": {
          "psnr": 22.76409188467456,
          "ssim": 0.48941484093666077
        },
        "Median": {
          "psnr": 20.337245235146387,
          "ssim": 0.3560012876987457
        },
        "Non-local means": {
          "psnr": 24.269311206936482,
          "ssim": 0.5712032914161682
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.166657752052183,
          "ssim": 0.19526620209217072,
          "loss": null,
          "seconds": 0.01215797197073698
        },
        {
          "step": 25,
          "psnr": 19.35699264362853,
          "ssim": 0.35055723786354065,
          "loss": 0.027332287281751633,
          "seconds": 0.16867346689105034
        },
        {
          "step": 100,
          "psnr": 23.40296851684135,
          "ssim": 0.5375953316688538,
          "loss": 0.02331148087978363,
          "seconds": 0.7224884163588285
        },
        {
          "step": 250,
          "psnr": 23.632408861716865,
          "ssim": 0.5540948510169983,
          "loss": 0.022971315309405327,
          "seconds": 1.699579467996955
        },
        {
          "step": 500,
          "psnr": 23.93551559305728,
          "ssim": 0.5688993334770203,
          "loss": 0.022626647725701332,
          "seconds": 2.95155409257859
        },
        {
          "step": 1000,
          "psnr": 24.221205272116574,
          "ssim": 0.5799756646156311,
          "loss": 0.022219156846404076,
          "seconds": 5.480914079584181
        },
        {
          "step": 1500,
          "psnr": 24.278212150335467,
          "ssim": 0.5821168422698975,
          "loss": 0.022062962874770164,
          "seconds": 9.046658029779792
        },
        {
          "step": 2000,
          "psnr": 24.261526521869957,
          "ssim": 0.5816782116889954,
          "loss": 0.0219369288533926,
          "seconds": 12.606351651251316
        }
      ]
    },
    {
      "id": "benchmark-22-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "22",
      "name": "Kodak 22",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.499298877082765,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 18.138034629180666,
          "ssim": 0.33133465051651
        },
        "ZS-N2N": {
          "psnr": 26.88793006377313,
          "ssim": 0.70806485414505
        },
        "Gaussian blur": {
          "psnr": 25.11206777675552,
          "ssim": 0.6307106614112854
        },
        "Median": {
          "psnr": 23.47534570823094,
          "ssim": 0.5192689895629883
        },
        "Non-local means": {
          "psnr": 26.036200022902122,
          "ssim": 0.6625865697860718
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 18.138034629180666,
          "ssim": 0.33133465051651,
          "loss": null,
          "seconds": 0.019775424152612686
        },
        {
          "step": 25,
          "psnr": 20.84328141227764,
          "ssim": 0.4271780550479889,
          "loss": 0.01319898571819067,
          "seconds": 0.20260048378258944
        },
        {
          "step": 100,
          "psnr": 25.67938104542197,
          "ssim": 0.6485795974731445,
          "loss": 0.010252897627651691,
          "seconds": 0.7541428413242102
        },
        {
          "step": 250,
          "psnr": 25.932372844172914,
          "ssim": 0.6654155850410461,
          "loss": 0.01017750147730112,
          "seconds": 1.8468092363327742
        },
        {
          "step": 500,
          "psnr": 26.270716223110377,
          "ssim": 0.6794278025627136,
          "loss": 0.00991578958928585,
          "seconds": 3.7517813574522734
        },
        {
          "step": 1000,
          "psnr": 26.68753000328536,
          "ssim": 0.6980672478675842,
          "loss": 0.009671248495578766,
          "seconds": 7.38678346760571
        },
        {
          "step": 1500,
          "psnr": 26.844387754712983,
          "ssim": 0.7050707340240479,
          "loss": 0.009577062912285328,
          "seconds": 10.935373009182513
        },
        {
          "step": 2000,
          "psnr": 26.88793006377313,
          "ssim": 0.70806485414505,
          "loss": 0.009501383639872074,
          "seconds": 14.498974051326513
        }
      ]
    },
    {
      "id": "benchmark-22-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "22",
      "name": "Kodak 22",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.158796307630837,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 21.153155910711906,
          "ssim": 0.4562399685382843
        },
        "ZS-N2N": {
          "psnr": 28.809009597396958,
          "ssim": 0.781319797039032
        },
        "Gaussian blur": {
          "psnr": 26.248032795232014,
          "ssim": 0.7108790278434753
        },
        "Median": {
          "psnr": 25.128503140091446,
          "ssim": 0.6209164261817932
        },
        "Non-local means": {
          "psnr": 27.71686463924484,
          "ssim": 0.7215965390205383
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 21.153155910711906,
          "ssim": 0.4562399685382843,
          "loss": null,
          "seconds": 0.016464071348309517
        },
        {
          "step": 25,
          "psnr": 22.50280889129779,
          "ssim": 0.5047761797904968,
          "loss": 0.007675784174352884,
          "seconds": 0.19200470205396414
        },
        {
          "step": 100,
          "psnr": 27.47316187203571,
          "ssim": 0.7269521355628967,
          "loss": 0.005716345272958279,
          "seconds": 0.7364116348326206
        },
        {
          "step": 250,
          "psnr": 27.89910185901853,
          "ssim": 0.7437775731086731,
          "loss": 0.005572658963501453,
          "seconds": 1.8112127585336566
        },
        {
          "step": 500,
          "psnr": 28.239666474014204,
          "ssim": 0.7574723362922668,
          "loss": 0.005462687462568283,
          "seconds": 3.580708619207144
        },
        {
          "step": 1000,
          "psnr": 28.595223445858412,
          "ssim": 0.7715427875518799,
          "loss": 0.005329351406544447,
          "seconds": 6.509250251576304
        },
        {
          "step": 1500,
          "psnr": 28.7351171183033,
          "ssim": 0.7771143913269043,
          "loss": 0.005274555180221796,
          "seconds": 9.540358513593674
        },
        {
          "step": 2000,
          "psnr": 28.809009597396958,
          "ssim": 0.781319797039032,
          "loss": 0.005221534986048937,
          "seconds": 13.158489366993308
        }
      ]
    },
    {
      "id": "benchmark-23-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "23",
      "name": "Parrots",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.519214944913983,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.201048041998085,
          "ssim": 0.6053228378295898
        },
        "ZS-N2N": {
          "psnr": 35.09725855392902,
          "ssim": 0.8956515192985535
        },
        "Gaussian blur": {
          "psnr": 32.11714416362647,
          "ssim": 0.8864095211029053
        },
        "Median": {
          "psnr": 31.91023967031676,
          "ssim": 0.8432725071907043
        },
        "Non-local means": {
          "psnr": 35.64802628617424,
          "ssim": 0.9337213039398193
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 28.201048041998085,
          "ssim": 0.6053228378295898,
          "loss": null,
          "seconds": 0.01810978166759014,
          "image": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 27.623055187044482,
          "ssim": 0.6157656311988831,
          "loss": 0.0019998783245682716,
          "seconds": 0.2807592647150159,
          "image": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.798633195816887,
          "ssim": 0.6792803406715393,
          "loss": 0.0015234140446409583,
          "seconds": 0.8854495948180556,
          "image": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 33.07490995841214,
          "ssim": 0.81815505027771,
          "loss": 0.0012754707131534815,
          "seconds": 2.0693726167082787,
          "image": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 33.731817508679306,
          "ssim": 0.8466251492500305,
          "loss": 0.0012366800801828504,
          "seconds": 3.5055307634174824,
          "image": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 34.20212664058339,
          "ssim": 0.877068817615509,
          "loss": 0.0011854602489620447,
          "seconds": 6.621123610064387,
          "image": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 34.893424660433595,
          "ssim": 0.888654887676239,
          "loss": 0.0011665638303384185,
          "seconds": 9.608245895244181,
          "image": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 35.09725855392902,
          "ssim": 0.8956515192985535,
          "loss": 0.0011546353343874216,
          "seconds": 12.472715569660068,
          "image": "assets/generated/benchmark-23-gaussian-10-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-23-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "23",
      "name": "Parrots",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.904868749901652,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.36391660908717,
          "ssim": 0.2768873870372772
        },
        "ZS-N2N": {
          "psnr": 29.78846542225486,
          "ssim": 0.7627784609794617
        },
        "Gaussian blur": {
          "psnr": 28.403898674289735,
          "ssim": 0.6826378703117371
        },
        "Median": {
          "psnr": 26.886289719280875,
          "ssim": 0.5773661136627197
        },
        "Non-local means": {
          "psnr": 31.401973426467308,
          "ssim": 0.8747586607933044
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.36391660908717,
          "ssim": 0.2768873870372772,
          "loss": null,
          "seconds": 0.027692205272614956,
          "image": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.439665310029405,
          "ssim": 0.31845512986183167,
          "loss": 0.008647997863590717,
          "seconds": 0.3155610216781497,
          "image": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 27.52625256960279,
          "ssim": 0.6049146056175232,
          "loss": 0.006056149955838919,
          "seconds": 0.9214609498158097,
          "image": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 28.595780322876145,
          "ssim": 0.6751623153686523,
          "loss": 0.00585538474842906,
          "seconds": 2.047563238069415,
          "image": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 29.043551133071777,
          "ssim": 0.7103140950202942,
          "loss": 0.005687455181032419,
          "seconds": 3.87430542614311,
          "image": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 29.428257833976335,
          "ssim": 0.742145836353302,
          "loss": 0.005571587942540646,
          "seconds": 7.5155130522325635,
          "image": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 29.680729825871413,
          "ssim": 0.7554173469543457,
          "loss": 0.00550505705177784,
          "seconds": 11.152388993650675,
          "image": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 29.78846542225486,
          "ssim": 0.7627784609794617,
          "loss": 0.005473381839692593,
          "seconds": 14.826169289648533,
          "image": "assets/generated/benchmark-23-gaussian-25-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-23-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "23",
      "name": "Parrots",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.759092858061194,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.777129513697606,
          "ssim": 0.12809443473815918
        },
        "ZS-N2N": {
          "psnr": 25.342687981814844,
          "ssim": 0.5915381908416748
        },
        "Gaussian blur": {
          "psnr": 23.74447569892597,
          "ssim": 0.43683281540870667
        },
        "Median": {
          "psnr": 21.705702498056173,
          "ssim": 0.32644739747047424
        },
        "Non-local means": {
          "psnr": 27.129727953445197,
          "ssim": 0.7684626579284668
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 14.777129513697606,
          "ssim": 0.12809443473815918,
          "loss": null,
          "seconds": 0.02121585700660944,
          "image": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 18.57549096267993,
          "ssim": 0.2163068652153015,
          "loss": 0.024455446749925613,
          "seconds": 0.30638960748910904,
          "image": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 24.326099106090524,
          "ssim": 0.4968906342983246,
          "loss": 0.019323749467730522,
          "seconds": 0.9444845337420702,
          "image": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 24.5638142341884,
          "ssim": 0.5266717076301575,
          "loss": 0.019040897488594055,
          "seconds": 2.1171325435861945,
          "image": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 24.897772495368827,
          "ssim": 0.557417094707489,
          "loss": 0.018734494224190712,
          "seconds": 3.985527243465185,
          "image": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 24.810330492465834,
          "ssim": 0.5799139142036438,
          "loss": 0.018569577485322952,
          "seconds": 7.619209796190262,
          "image": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 25.208999127721363,
          "ssim": 0.5875419974327087,
          "loss": 0.018329720944166183,
          "seconds": 11.186525356024504,
          "image": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 25.342687981814844,
          "ssim": 0.5915381908416748,
          "loss": 0.01825585775077343,
          "seconds": 13.661270674318075,
          "image": "assets/generated/benchmark-23-gaussian-50-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-23-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "23",
      "name": "Parrots",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.641851578839123,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 12.995636329552855,
          "ssim": 0.10936246067285538
        },
        "ZS-N2N": {
          "psnr": 25.142095459804956,
          "ssim": 0.5476732850074768
        },
        "Gaussian blur": {
          "psnr": 22.89931525246477,
          "ssim": 0.40107253193855286
        },
        "Median": {
          "psnr": 20.27984486733423,
          "ssim": 0.2829643189907074
        },
        "Non-local means": {
          "psnr": 25.5820941059358,
          "ssim": 0.7442190051078796
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 12.995636329552855,
          "ssim": 0.10936246067285538,
          "loss": null,
          "seconds": 0.013061879202723503,
          "image": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 18.474886543568935,
          "ssim": 0.21585716307163239,
          "loss": 0.03467106074094772,
          "seconds": 0.21539391949772835,
          "image": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 24.075108522413817,
          "ssim": 0.4702242314815521,
          "loss": 0.0288636963814497,
          "seconds": 0.8021659534424543,
          "image": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 24.55035699315165,
          "ssim": 0.5030807852745056,
          "loss": 0.028461216017603874,
          "seconds": 1.9617674155160785,
          "image": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 24.758551442520684,
          "ssim": 0.5249659419059753,
          "loss": 0.028103869408369064,
          "seconds": 3.8876440161839128,
          "image": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 25.029531591980465,
          "ssim": 0.5397740602493286,
          "loss": 0.02770249731838703,
          "seconds": 7.536663228645921,
          "image": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 25.11106024053829,
          "ssim": 0.5452724099159241,
          "loss": 0.027536608278751373,
          "seconds": 11.251171490177512,
          "image": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 25.142095459804956,
          "ssim": 0.5476732850074768,
          "loss": 0.027372024953365326,
          "seconds": 14.613973992876709,
          "image": "assets/generated/benchmark-23-poisson-10-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-23-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "23",
      "name": "Parrots",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.703717783093452,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.002474625320257,
          "ssim": 0.1957276612520218
        },
        "ZS-N2N": {
          "psnr": 28.130511728536366,
          "ssim": 0.6962730884552002
        },
        "Gaussian blur": {
          "psnr": 26.3167460294678,
          "ssim": 0.5713950395584106
        },
        "Median": {
          "psnr": 24.1433117913971,
          "ssim": 0.45260873436927795
        },
        "Non-local means": {
          "psnr": 28.694735039255164,
          "ssim": 0.8187283873558044
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 17.002474625320257,
          "ssim": 0.1957276612520218,
          "loss": null,
          "seconds": 0.022175125777721405,
          "image": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 19.94684509555193,
          "ssim": 0.2674599885940552,
          "loss": 0.01647835783660412,
          "seconds": 0.2766639981418848,
          "image": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 26.474719076334786,
          "ssim": 0.5733783841133118,
          "loss": 0.012220172211527824,
          "seconds": 0.8821749305352569,
          "image": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 27.104801319256584,
          "ssim": 0.6206514239311218,
          "loss": 0.01194171141833067,
          "seconds": 2.016773344948888,
          "image": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 27.386695024663993,
          "ssim": 0.6464222073554993,
          "loss": 0.011749127879738808,
          "seconds": 3.8750818157568574,
          "image": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 27.858472487959908,
          "ssim": 0.6764933466911316,
          "loss": 0.011504796333611012,
          "seconds": 7.500532348640263,
          "image": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 28.029093903183945,
          "ssim": 0.6876968741416931,
          "loss": 0.011403998360037804,
          "seconds": 9.9037259016186,
          "image": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 28.130511728536366,
          "ssim": 0.6962730884552002,
          "loss": 0.011319502256810665,
          "seconds": 12.66819559596479,
          "image": "assets/generated/benchmark-23-poisson-25-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-23-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "23",
      "name": "Parrots",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 15.014236058108509,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.02958679049585,
          "ssim": 0.2868659198284149
        },
        "ZS-N2N": {
          "psnr": 30.16723669110292,
          "ssim": 0.7775302529335022
        },
        "Gaussian blur": {
          "psnr": 28.542291059627107,
          "ssim": 0.6956074833869934
        },
        "Median": {
          "psnr": 26.74112226570527,
          "ssim": 0.5879898071289062
        },
        "Non-local means": {
          "psnr": 30.078212143085985,
          "ssim": 0.8517987132072449
        }
      },
      "images": {
        "clean": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/clean.png",
        "noisy": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/noisy.png",
        "denoised": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/denoised.png",
        "error": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/error.png",
        "gaussian-blur": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/gaussian-blur.png",
        "median": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/median.png",
        "non-local-means": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.02958679049585,
          "ssim": 0.2868659198284149,
          "loss": null,
          "seconds": 0.015887372195720673,
          "image": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.62147312122583,
          "ssim": 0.3391784131526947,
          "loss": 0.009311809204518795,
          "seconds": 0.24050910118967295,
          "image": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 27.730181119647014,
          "ssim": 0.6254414916038513,
          "loss": 0.006568734999746084,
          "seconds": 0.8863080581650138,
          "image": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 28.90719360317746,
          "ssim": 0.6974940299987793,
          "loss": 0.006311066448688507,
          "seconds": 2.061878113076091,
          "image": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 29.34849219917725,
          "ssim": 0.7297296524047852,
          "loss": 0.006189238745719194,
          "seconds": 3.928287150338292,
          "image": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 29.666993981835525,
          "ssim": 0.755312442779541,
          "loss": 0.006081866566091776,
          "seconds": 7.60777002107352,
          "image": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 30.021321007445067,
          "ssim": 0.7681718468666077,
          "loss": 0.006007262505590916,
          "seconds": 11.262182718142867,
          "image": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 30.16723669110292,
          "ssim": 0.7775302529335022,
          "loss": 0.0059537156485021114,
          "seconds": 14.958092538639903,
          "image": "assets/generated/benchmark-23-poisson-50-256-48-full-2000/step-2000.png"
        }
      ]
    },
    {
      "id": "benchmark-24-gaussian-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "24",
      "name": "Kodak 24",
      "size": 256,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.514984691515565,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.128736594934914,
          "ssim": 0.6914077401161194
        },
        "ZS-N2N": {
          "psnr": 33.11443658360502,
          "ssim": 0.8958601951599121
        },
        "Gaussian blur": {
          "psnr": 29.11567919765877,
          "ssim": 0.8475940227508545
        },
        "Median": {
          "psnr": 28.50654680562346,
          "ssim": 0.8129097819328308
        },
        "Non-local means": {
          "psnr": 34.05086005772971,
          "ssim": 0.8969342708587646
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 28.128736594934914,
          "ssim": 0.6914077401161194,
          "loss": null,
          "seconds": 0.012378490529954433
        },
        {
          "step": 25,
          "psnr": 28.142514626678874,
          "ssim": 0.7045724391937256,
          "loss": 0.0021904774475842714,
          "seconds": 0.17485937755554914
        },
        {
          "step": 100,
          "psnr": 30.730939158364897,
          "ssim": 0.7932894825935364,
          "loss": 0.001735593075864017,
          "seconds": 0.6452333498746157
        },
        {
          "step": 250,
          "psnr": 33.196051101838066,
          "ssim": 0.8752861022949219,
          "loss": 0.0015226431423798203,
          "seconds": 1.6142250429838896
        },
        {
          "step": 500,
          "psnr": 33.37164706621925,
          "ssim": 0.8829554915428162,
          "loss": 0.0014842633390799165,
          "seconds": 3.088757344521582
        },
        {
          "step": 1000,
          "psnr": 33.22035314152447,
          "ssim": 0.8884835243225098,
          "loss": 0.0014486938016489148,
          "seconds": 6.287700396031141
        },
        {
          "step": 1500,
          "psnr": 33.283351720678226,
          "ssim": 0.8926435112953186,
          "loss": 0.0014101697597652674,
          "seconds": 9.138774452731013
        },
        {
          "step": 2000,
          "psnr": 33.11443658360502,
          "ssim": 0.8958601951599121,
          "loss": 0.0013840006431564689,
          "seconds": 12.514687358401716
        }
      ]
    },
    {
      "id": "benchmark-24-gaussian-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "24",
      "name": "Kodak 24",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.207026738673449,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.1980978391764,
          "ssim": 0.3492811620235443
        },
        "ZS-N2N": {
          "psnr": 28.84090410444765,
          "ssim": 0.7511599063873291
        },
        "Gaussian blur": {
          "psnr": 26.888916939081717,
          "ssim": 0.6887719035148621
        },
        "Median": {
          "psnr": 25.379994749118904,
          "ssim": 0.5927427411079407
        },
        "Non-local means": {
          "psnr": 29.405170766700273,
          "ssim": 0.7706484794616699
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.1980978391764,
          "ssim": 0.3492811620235443,
          "loss": null,
          "seconds": 0.022643226198852062
        },
        {
          "step": 25,
          "psnr": 22.037732749957204,
          "ssim": 0.4207472801208496,
          "loss": 0.008663978427648544,
          "seconds": 0.2119214991107583
        },
        {
          "step": 100,
          "psnr": 27.59408278528022,
          "ssim": 0.6846356987953186,
          "loss": 0.006373008247464895,
          "seconds": 0.7623690646141768
        },
        {
          "step": 250,
          "psnr": 27.887200590552318,
          "ssim": 0.7047597765922546,
          "loss": 0.0062674167566001415,
          "seconds": 1.8500664215534925
        },
        {
          "step": 500,
          "psnr": 27.938737041438486,
          "ssim": 0.7147036194801331,
          "loss": 0.006325426511466503,
          "seconds": 3.5049390560016036
        },
        {
          "step": 1000,
          "psnr": 28.689478723570495,
          "ssim": 0.7379484176635742,
          "loss": 0.006049389950931072,
          "seconds": 6.453349567018449
        },
        {
          "step": 1500,
          "psnr": 28.81531667385299,
          "ssim": 0.7461166977882385,
          "loss": 0.005994188599288464,
          "seconds": 9.725461381487548
        },
        {
          "step": 2000,
          "psnr": 28.84090410444765,
          "ssim": 0.7511599063873291,
          "loss": 0.005967544857412577,
          "seconds": 13.206795560196042
        }
      ]
    },
    {
      "id": "benchmark-24-gaussian-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "24",
      "name": "Kodak 24",
      "size": 256,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 12.548581506125629,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.497990690720856,
          "ssim": 0.15878669917583466
        },
        "ZS-N2N": {
          "psnr": 25.102259247481324,
          "ssim": 0.5855324268341064
        },
        "Gaussian blur": {
          "psnr": 23.221973646143642,
          "ssim": 0.46579912304878235
        },
        "Median": {
          "psnr": 21.089296094158037,
          "ssim": 0.354755163192749
        },
        "Non-local means": {
          "psnr": 25.4349007449106,
          "ssim": 0.6167718768119812
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 14.497990690720856,
          "ssim": 0.15878669917583466,
          "loss": null,
          "seconds": 0.012154119089245796
        },
        {
          "step": 25,
          "psnr": 19.409105911856734,
          "ssim": 0.3017677366733551,
          "loss": 0.02479696460068226,
          "seconds": 0.139933368191123
        },
        {
          "step": 100,
          "psnr": 24.590925470996044,
          "ssim": 0.5526062846183777,
          "loss": 0.020484833046793938,
          "seconds": 0.4594045905396342
        },
        {
          "step": 250,
          "psnr": 24.733963974283885,
          "ssim": 0.5653014183044434,
          "loss": 0.020360268652439117,
          "seconds": 1.0564968390390277
        },
        {
          "step": 500,
          "psnr": 24.844255946995972,
          "ssim": 0.5716257691383362,
          "loss": 0.020209461450576782,
          "seconds": 2.6178014585748315
        },
        {
          "step": 1000,
          "psnr": 24.929388341013823,
          "ssim": 0.5769973397254944,
          "loss": 0.019997315481305122,
          "seconds": 5.650000422261655
        },
        {
          "step": 1500,
          "psnr": 25.030737110048378,
          "ssim": 0.5814505219459534,
          "loss": 0.019871557131409645,
          "seconds": 9.017686513252556
        },
        {
          "step": 2000,
          "psnr": 25.102259247481324,
          "ssim": 0.5855324268341064,
          "loss": 0.019766824319958687,
          "seconds": 12.548292146995664
        }
      ]
    },
    {
      "id": "benchmark-24-poisson-10-256-48-full-2000",
      "group": "benchmark",
      "scene": "24",
      "name": "Kodak 24",
      "size": 256,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 13.458601909689605,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.902635059050228,
          "ssim": 0.15428633987903595
        },
        "ZS-N2N": {
          "psnr": 25.270761055018255,
          "ssim": 0.5917757153511047
        },
        "Gaussian blur": {
          "psnr": 22.98450499835838,
          "ssim": 0.4658537805080414
        },
        "Median": {
          "psnr": 20.429007734594936,
          "ssim": 0.33866146206855774
        },
        "Non-local means": {
          "psnr": 24.970279530736576,
          "ssim": 0.576653778553009
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 13.902635059050228,
          "ssim": 0.15428633987903595,
          "loss": null,
          "seconds": 0.012755216099321842
        },
        {
          "step": 25,
          "psnr": 19.447868384592578,
          "ssim": 0.3157205581665039,
          "loss": 0.02804475650191307,
          "seconds": 0.14039894845336676
        },
        {
          "step": 100,
          "psnr": 24.687500784904582,
          "ssim": 0.5583030581474304,
          "loss": 0.023571021854877472,
          "seconds": 0.47911706659942865
        },
        {
          "step": 250,
          "psnr": 24.80964121922048,
          "ssim": 0.5692755579948425,
          "loss": 0.02343742921948433,
          "seconds": 1.3981933547183871
        },
        {
          "step": 500,
          "psnr": 24.941248706635456,
          "ssim": 0.575529158115387,
          "loss": 0.023273801431059837,
          "seconds": 3.1035142736509442
        },
        {
          "step": 1000,
          "psnr": 25.02132500101527,
          "ssim": 0.5821314454078674,
          "loss": 0.023013444617390633,
          "seconds": 6.574948997236788
        },
        {
          "step": 1500,
          "psnr": 25.171678490833912,
          "ssim": 0.5866556167602539,
          "loss": 0.022803084924817085,
          "seconds": 10.17565662972629
        },
        {
          "step": 2000,
          "psnr": 25.270761055018255,
          "ssim": 0.5917757153511047,
          "loss": 0.022630441933870316,
          "seconds": 13.458373663946986
        }
      ]
    },
    {
      "id": "benchmark-24-poisson-25-256-48-full-2000",
      "group": "benchmark",
      "scene": "24",
      "name": "Kodak 24",
      "size": 256,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.089525653980672,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.882346803605145,
          "ssim": 0.27445363998413086
        },
        "ZS-N2N": {
          "psnr": 27.50014523402149,
          "ssim": 0.6980366706848145
        },
        "Gaussian blur": {
          "psnr": 25.744716202107977,
          "ssim": 0.617669403553009
        },
        "Median": {
          "psnr": 23.756366894448885,
          "ssim": 0.50357586145401
        },
        "Non-local means": {
          "psnr": 27.661635732880047,
          "ssim": 0.6951761245727539
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 17.882346803605145,
          "ssim": 0.27445363998413086,
          "loss": null,
          "seconds": 0.016308807767927647
        },
        {
          "step": 25,
          "psnr": 20.794120743156665,
          "ssim": 0.3762413561344147,
          "loss": 0.013383825309574604,
          "seconds": 0.19518454652279615
        },
        {
          "step": 100,
          "psnr": 26.611858340728386,
          "ssim": 0.6473091840744019,
          "loss": 0.01016925647854805,
          "seconds": 0.7509608874097466
        },
        {
          "step": 250,
          "psnr": 26.796503975896428,
          "ssim": 0.6573745608329773,
          "loss": 0.010076150298118591,
          "seconds": 1.7070091981440783
        },
        {
          "step": 500,
          "psnr": 26.439680295848436,
          "ssim": 0.6656052470207214,
          "loss": 0.010163580998778343,
          "seconds": 3.454066662117839
        },
        {
          "step": 1000,
          "psnr": 27.253792231184207,
          "ssim": 0.6815509796142578,
          "loss": 0.00980075728148222,
          "seconds": 7.072179361246526
        },
        {
          "step": 1500,
          "psnr": 27.38706149778313,
          "ssim": 0.689810037612915,
          "loss": 0.009714028798043728,
          "seconds": 10.720325184054673
        },
        {
          "step": 2000,
          "psnr": 27.50014523402149,
          "ssim": 0.6980366706848145,
          "loss": 0.009624210186302662,
          "seconds": 14.089349002577364
        }
      ]
    },
    {
      "id": "benchmark-24-poisson-50-256-48-full-2000",
      "group": "benchmark",
      "scene": "24",
      "name": "Kodak 24",
      "size": 256,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 2000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 14.422412963584065,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.880247888506524,
          "ssim": 0.3915928304195404
        },
        "ZS-N2N": {
          "psnr": 29.212231791656592,
          "ssim": 0.7719149589538574
        },
        "Gaussian blur": {
          "psnr": 27.2488313700576,
          "ssim": 0.7135551571846008
        },
        "Median": {
          "psnr": 25.702780571626406,
          "ssim": 0.6211543679237366
        },
        "Non-local means": {
          "psnr": 29.330385352378528,
          "ssim": 0.7686834931373596
        }
      },
      "images": {},
      "history": [
        {
          "step": 0,
          "psnr": 20.880247888506524,
          "ssim": 0.3915928304195404,
          "loss": null,
          "seconds": 0.015379698947072029
        },
        {
          "step": 25,
          "psnr": 22.542532666688665,
          "ssim": 0.4566234052181244,
          "loss": 0.0077049508690834045,
          "seconds": 0.18877157475799322
        },
        {
          "step": 100,
          "psnr": 28.069055097607873,
          "ssim": 0.7075656056404114,
          "loss": 0.005625427700579166,
          "seconds": 0.7339760242030025
        },
        {
          "step": 250,
          "psnr": 28.551386552829243,
          "ssim": 0.7315943241119385,
          "loss": 0.005498992279171944,
          "seconds": 1.8227066844701767
        },
        {
          "step": 500,
          "psnr": 28.72306305673172,
          "ssim": 0.7386159896850586,
          "loss": 0.005434969440102577,
          "seconds": 3.631180441007018
        },
        {
          "step": 1000,
          "psnr": 29.08759262222201,
          "ssim": 0.7578527927398682,
          "loss": 0.005313543137162924,
          "seconds": 7.235981663689017
        },
        {
          "step": 1500,
          "psnr": 29.182349727169694,
          "ssim": 0.7657186388969421,
          "loss": 0.005252281203866005,
          "seconds": 10.835082451812923
        },
        {
          "step": 2000,
          "psnr": 29.212231791656592,
          "ssim": 0.7719149589538574,
          "loss": 0.005199667531996965,
          "seconds": 14.421986213885248
        }
      ]
    },
    {
      "id": "correlation-04-correlated-25-128-48-full-1000",
      "group": "correlation",
      "scene": "04",
      "name": "Portrait",
      "size": 128,
      "noise": "correlated",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.529791818931699,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.1947187459003,
          "ssim": 0.2289162427186966
        },
        "ZS-N2N": {
          "psnr": 20.33537516565749,
          "ssim": 0.23212380707263947
        },
        "Gaussian blur": {
          "psnr": 22.627552358019372,
          "ssim": 0.32359474897384644
        },
        "Median": {
          "psnr": 22.02403831253204,
          "ssim": 0.29196223616600037
        },
        "Non-local means": {
          "psnr": 20.202833414906408,
          "ssim": 0.22925324738025665
        }
      },
      "images": {
        "clean": "assets/generated/correlation-04-correlated-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/correlation-04-correlated-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/correlation-04-correlated-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/correlation-04-correlated-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/correlation-04-correlated-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/correlation-04-correlated-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/correlation-04-correlated-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.1947187459003,
          "ssim": 0.2289162427186966,
          "loss": null,
          "seconds": 0.0065646423026919365,
          "image": "assets/generated/correlation-04-correlated-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 20.185378461719353,
          "ssim": 0.22502215206623077,
          "loss": 0.0009155102306976914,
          "seconds": 0.20734237506985664,
          "image": "assets/generated/correlation-04-correlated-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 20.24537000909232,
          "ssim": 0.22954551875591278,
          "loss": 0.0006197087932378054,
          "seconds": 0.7797922706231475,
          "image": "assets/generated/correlation-04-correlated-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 20.319853546467623,
          "ssim": 0.23166240751743317,
          "loss": 0.0005840799422003329,
          "seconds": 1.9338174210861325,
          "image": "assets/generated/correlation-04-correlated-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 20.33245083609511,
          "ssim": 0.23201197385787964,
          "loss": 0.0005755634047091007,
          "seconds": 3.797936525195837,
          "image": "assets/generated/correlation-04-correlated-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 20.33537516565749,
          "ssim": 0.23212380707263947,
          "loss": 0.0005718300817534328,
          "seconds": 7.485373944975436,
          "image": "assets/generated/correlation-04-correlated-25-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "correlation-04-gaussian-25-128-48-full-1000",
      "group": "correlation",
      "scene": "04",
      "name": "Portrait",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.333826914429665,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.165809846933364,
          "ssim": 0.1908036470413208
        },
        "ZS-N2N": {
          "psnr": 32.03005939445453,
          "ssim": 0.7839841246604919
        },
        "Gaussian blur": {
          "psnr": 29.503287554668155,
          "ssim": 0.6255719065666199
        },
        "Median": {
          "psnr": 27.402231724820233,
          "ssim": 0.503498375415802
        },
        "Non-local means": {
          "psnr": 33.17451855325815,
          "ssim": 0.8431233763694763
        }
      },
      "images": {
        "clean": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.165809846933364,
          "ssim": 0.1908036470413208,
          "loss": null,
          "seconds": 0.010698607191443443,
          "image": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.873635967626956,
          "ssim": 0.24444526433944702,
          "loss": 0.008485437370836735,
          "seconds": 0.22834216617047787,
          "image": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 30.28255996065687,
          "ssim": 0.6790075898170471,
          "loss": 0.005672911182045937,
          "seconds": 0.8258048417046666,
          "image": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.4397404600601,
          "ssim": 0.7463468909263611,
          "loss": 0.005483962595462799,
          "seconds": 1.9388873158022761,
          "image": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.93984896991988,
          "ssim": 0.7778082489967346,
          "loss": 0.005376648157835007,
          "seconds": 3.7019670186564326,
          "image": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.03005939445453,
          "ssim": 0.7839841246604919,
          "loss": 0.005254876334220171,
          "seconds": 7.292752704583108,
          "image": "assets/generated/correlation-04-gaussian-25-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "correlation-23-correlated-25-128-48-full-1000",
      "group": "correlation",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "correlated",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.424344132654369,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.33714994221347,
          "ssim": 0.2140672355890274
        },
        "ZS-N2N": {
          "psnr": 20.46514074122666,
          "ssim": 0.21765907108783722
        },
        "Gaussian blur": {
          "psnr": 22.777864399131865,
          "ssim": 0.3205028474330902
        },
        "Median": {
          "psnr": 22.150058791313064,
          "ssim": 0.28587207198143005
        },
        "Non-local means": {
          "psnr": 20.345366800590284,
          "ssim": 0.21448929607868195
        }
      },
      "images": {
        "clean": "assets/generated/correlation-23-correlated-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/correlation-23-correlated-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/correlation-23-correlated-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/correlation-23-correlated-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/correlation-23-correlated-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/correlation-23-correlated-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/correlation-23-correlated-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.33714994221347,
          "ssim": 0.2140672355890274,
          "loss": null,
          "seconds": 0.004839867353439331,
          "image": "assets/generated/correlation-23-correlated-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 20.245672600077647,
          "ssim": 0.21271967887878418,
          "loss": 0.0007746299961581826,
          "seconds": 0.17959151696413755,
          "image": "assets/generated/correlation-23-correlated-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 20.375584009108124,
          "ssim": 0.21516090631484985,
          "loss": 0.0005669511738233268,
          "seconds": 0.7549737710505724,
          "image": "assets/generated/correlation-23-correlated-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 20.453084671125872,
          "ssim": 0.2174285650253296,
          "loss": 0.0005180921289138496,
          "seconds": 1.8447856456041336,
          "image": "assets/generated/correlation-23-correlated-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 20.45955654022178,
          "ssim": 0.2174932211637497,
          "loss": 0.0005056150257587433,
          "seconds": 3.6894775051623583,
          "image": "assets/generated/correlation-23-correlated-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 20.46514074122666,
          "ssim": 0.21765907108783722,
          "loss": 0.0005013430491089821,
          "seconds": 7.388173144310713,
          "image": "assets/generated/correlation-23-correlated-25-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "correlation-23-gaussian-25-128-48-full-1000",
      "group": "correlation",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.547754088416696,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 32.22140971329401,
          "ssim": 0.7959730625152588
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.010435269214212894,
          "image": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.48797764929775,
          "ssim": 0.2166072130203247,
          "loss": 0.008456176146864891,
          "seconds": 0.22727569565176964,
          "image": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.18666196394828,
          "ssim": 0.6224849224090576,
          "loss": 0.005615896079689264,
          "seconds": 0.8198086069896817,
          "image": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.424627130024476,
          "ssim": 0.7579042911529541,
          "loss": 0.005261691752821207,
          "seconds": 1.9522071639075875,
          "image": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.938414853946767,
          "ssim": 0.7877087593078613,
          "loss": 0.005143454298377037,
          "seconds": 3.834393826313317,
          "image": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.22140971329401,
          "ssim": 0.7959730625152588,
          "loss": 0.005038368050009012,
          "seconds": 7.503860172815621,
          "image": "assets/generated/correlation-23-gaussian-25-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "hero-23-gaussian-25-256-48-full-3000",
      "group": "hero",
      "scene": "23",
      "name": "Parrots",
      "size": 256,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 3000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 21.677208498120308,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.36391660908717,
          "ssim": 0.2768873870372772
        },
        "ZS-N2N": {
          "psnr": 29.954993525309703,
          "ssim": 0.7709692120552063
        },
        "Gaussian blur": {
          "psnr": 28.403898674289735,
          "ssim": 0.6826378703117371
        },
        "Median": {
          "psnr": 26.886289719280875,
          "ssim": 0.5773661136627197
        },
        "Non-local means": {
          "psnr": 31.401973426467308,
          "ssim": 0.8747586607933044
        }
      },
      "images": {
        "clean": "assets/generated/hero-23-gaussian-25-256-48-full-3000/clean.png",
        "noisy": "assets/generated/hero-23-gaussian-25-256-48-full-3000/noisy.png",
        "denoised": "assets/generated/hero-23-gaussian-25-256-48-full-3000/denoised.png",
        "error": "assets/generated/hero-23-gaussian-25-256-48-full-3000/error.png",
        "gaussian-blur": "assets/generated/hero-23-gaussian-25-256-48-full-3000/gaussian-blur.png",
        "median": "assets/generated/hero-23-gaussian-25-256-48-full-3000/median.png",
        "non-local-means": "assets/generated/hero-23-gaussian-25-256-48-full-3000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.36391660908717,
          "ssim": 0.2768873870372772,
          "loss": null,
          "seconds": 0.013703974895179272,
          "image": "assets/generated/hero-23-gaussian-25-256-48-full-3000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.439668127251707,
          "ssim": 0.318455308675766,
          "loss": 0.008647994138300419,
          "seconds": 0.5082381535321474,
          "image": "assets/generated/hero-23-gaussian-25-256-48-full-3000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 27.525805805364286,
          "ssim": 0.6049167513847351,
          "loss": 0.006056027952581644,
          "seconds": 0.8781839637085795,
          "image": "assets/generated/hero-23-gaussian-25-256-48-full-3000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 28.604035008350507,
          "ssim": 0.674595296382904,
          "loss": 0.005819553975015879,
          "seconds": 1.9067365806549788,
          "image": "assets/generated/hero-23-gaussian-25-256-48-full-3000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 29.03386775550966,
          "ssim": 0.7100672125816345,
          "loss": 0.0056932722218334675,
          "seconds": 3.5216974215582013,
          "image": "assets/generated/hero-23-gaussian-25-256-48-full-3000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 29.491037800317798,
          "ssim": 0.7403861880302429,
          "loss": 0.005559177603572607,
          "seconds": 7.076998193748295,
          "image": "assets/generated/hero-23-gaussian-25-256-48-full-3000/step-1000.png"
        },
        {
          "step": 1500,
          "psnr": 29.68521685296169,
          "ssim": 0.7551655173301697,
          "loss": 0.005505330394953489,
          "seconds": 10.749134574085474,
          "image": "assets/generated/hero-23-gaussian-25-256-48-full-3000/step-1500.png"
        },
        {
          "step": 2000,
          "psnr": 29.80032772719129,
          "ssim": 0.7621871829032898,
          "loss": 0.005491707008332014,
          "seconds": 14.398748059757054,
          "image": "assets/generated/hero-23-gaussian-25-256-48-full-3000/step-2000.png"
        },
        {
          "step": 3000,
          "psnr": 29.954993525309703,
          "ssim": 0.7709692120552063,
          "loss": 0.005418401677161455,
          "seconds": 21.61700950283557,
          "image": "assets/generated/hero-23-gaussian-25-256-48-full-3000/step-3000.png"
        }
      ]
    },
    {
      "id": "noise-04-gaussian-10-128-48-full-1000",
      "group": "noise",
      "scene": "04",
      "name": "Portrait",
      "size": 128,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.755298590287566,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.11104239629197,
          "ssim": 0.541793704032898
        },
        "ZS-N2N": {
          "psnr": 36.632812149832226,
          "ssim": 0.9035655856132507
        },
        "Gaussian blur": {
          "psnr": 34.81173960390215,
          "ssim": 0.8614034652709961
        },
        "Median": {
          "psnr": 33.39209901940463,
          "ssim": 0.8017529845237732
        },
        "Non-local means": {
          "psnr": 36.5897200949658,
          "ssim": 0.9033793807029724
        }
      },
      "images": {
        "clean": "assets/generated/noise-04-gaussian-10-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-04-gaussian-10-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-04-gaussian-10-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-04-gaussian-10-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-04-gaussian-10-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-04-gaussian-10-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-04-gaussian-10-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 28.11104239629197,
          "ssim": 0.541793704032898,
          "loss": null,
          "seconds": 0.01092526875436306,
          "image": "assets/generated/noise-04-gaussian-10-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 27.95242069233986,
          "ssim": 0.5536156296730042,
          "loss": 0.0018806357402354479,
          "seconds": 0.3318092171102762,
          "image": "assets/generated/noise-04-gaussian-10-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 31.608559285109333,
          "ssim": 0.7155913710594177,
          "loss": 0.001300677191466093,
          "seconds": 0.9113472709432244,
          "image": "assets/generated/noise-04-gaussian-10-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 35.514680827317946,
          "ssim": 0.8705651760101318,
          "loss": 0.0010816374560818076,
          "seconds": 2.0692589916288853,
          "image": "assets/generated/noise-04-gaussian-10-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 36.31809122445447,
          "ssim": 0.8949069976806641,
          "loss": 0.0010347880888730288,
          "seconds": 3.9508017087355256,
          "image": "assets/generated/noise-04-gaussian-10-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 36.632812149832226,
          "ssim": 0.9035655856132507,
          "loss": 0.0010076770558953285,
          "seconds": 7.7136319084092975,
          "image": "assets/generated/noise-04-gaussian-10-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-04-gaussian-25-128-48-full-1000",
      "group": "noise",
      "scene": "04",
      "name": "Portrait",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.481944190338254,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.165809846933364,
          "ssim": 0.1908036470413208
        },
        "ZS-N2N": {
          "psnr": 32.070981278861915,
          "ssim": 0.7845540046691895
        },
        "Gaussian blur": {
          "psnr": 29.503287554668155,
          "ssim": 0.6255719065666199
        },
        "Median": {
          "psnr": 27.402231724820233,
          "ssim": 0.503498375415802
        },
        "Non-local means": {
          "psnr": 33.17451855325815,
          "ssim": 0.8431233763694763
        }
      },
      "images": {
        "clean": "assets/generated/noise-04-gaussian-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-04-gaussian-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-04-gaussian-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-04-gaussian-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-04-gaussian-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-04-gaussian-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-04-gaussian-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.165809846933364,
          "ssim": 0.1908036470413208,
          "loss": null,
          "seconds": 0.010608140379190445,
          "image": "assets/generated/noise-04-gaussian-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.873637524266737,
          "ssim": 0.24444536864757538,
          "loss": 0.008485433645546436,
          "seconds": 0.2278982773423195,
          "image": "assets/generated/noise-04-gaussian-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 30.28290368245001,
          "ssim": 0.6790475845336914,
          "loss": 0.005673256702721119,
          "seconds": 0.8474179059267044,
          "image": "assets/generated/noise-04-gaussian-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.48574310595743,
          "ssim": 0.7475176453590393,
          "loss": 0.005481659434735775,
          "seconds": 1.9691716451197863,
          "image": "assets/generated/noise-04-gaussian-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.951946768972505,
          "ssim": 0.7778066992759705,
          "loss": 0.0053782956674695015,
          "seconds": 3.8229221357032657,
          "image": "assets/generated/noise-04-gaussian-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.070981278861915,
          "ssim": 0.7845540046691895,
          "loss": 0.00525418296456337,
          "seconds": 7.452326983213425,
          "image": "assets/generated/noise-04-gaussian-25-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-04-gaussian-50-128-48-full-1000",
      "group": "noise",
      "scene": "04",
      "name": "Portrait",
      "size": 128,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.058641296811402,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.369935151788685,
          "ssim": 0.06744114309549332
        },
        "ZS-N2N": {
          "psnr": 27.856532581091948,
          "ssim": 0.5772905945777893
        },
        "Gaussian blur": {
          "psnr": 24.2290052370238,
          "ssim": 0.3479985296726227
        },
        "Median": {
          "psnr": 21.805674630751245,
          "ssim": 0.2401009351015091
        },
        "Non-local means": {
          "psnr": 29.836905411542297,
          "ssim": 0.7425486445426941
        }
      },
      "images": {
        "clean": "assets/generated/noise-04-gaussian-50-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-04-gaussian-50-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-04-gaussian-50-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-04-gaussian-50-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-04-gaussian-50-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-04-gaussian-50-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-04-gaussian-50-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 14.369935151788685,
          "ssim": 0.06744114309549332,
          "loss": null,
          "seconds": 0.010640578344464302,
          "image": "assets/generated/noise-04-gaussian-50-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 19.73272291388202,
          "ssim": 0.17337043583393097,
          "loss": 0.024875309318304062,
          "seconds": 0.24256304651498795,
          "image": "assets/generated/noise-04-gaussian-50-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 27.62829876125874,
          "ssim": 0.5798659324645996,
          "loss": 0.01976632885634899,
          "seconds": 0.8401400279253721,
          "image": "assets/generated/noise-04-gaussian-50-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 28.060027495096197,
          "ssim": 0.606703519821167,
          "loss": 0.019478164613246918,
          "seconds": 1.9605861343443394,
          "image": "assets/generated/noise-04-gaussian-50-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 28.194278753356613,
          "ssim": 0.608788788318634,
          "loss": 0.019177177920937538,
          "seconds": 3.4544052947312593,
          "image": "assets/generated/noise-04-gaussian-50-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 27.856532581091948,
          "ssim": 0.5772905945777893,
          "loss": 0.01883363164961338,
          "seconds": 7.019407901912928,
          "image": "assets/generated/noise-04-gaussian-50-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-04-poisson-10-128-48-full-1000",
      "group": "noise",
      "scene": "04",
      "name": "Portrait",
      "size": 128,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.549427969381213,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.47320615576427,
          "ssim": 0.06451787799596786
        },
        "ZS-N2N": {
          "psnr": 27.30171678045153,
          "ssim": 0.529551088809967
        },
        "Gaussian blur": {
          "psnr": 23.300082875139125,
          "ssim": 0.31590697169303894
        },
        "Median": {
          "psnr": 20.572078462959205,
          "ssim": 0.20434333384037018
        },
        "Non-local means": {
          "psnr": 29.266721067621102,
          "ssim": 0.7416539192199707
        }
      },
      "images": {
        "clean": "assets/generated/noise-04-poisson-10-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-04-poisson-10-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-04-poisson-10-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-04-poisson-10-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-04-poisson-10-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-04-poisson-10-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-04-poisson-10-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 13.47320615576427,
          "ssim": 0.06451787799596786,
          "loss": null,
          "seconds": 0.010673525743186474,
          "image": "assets/generated/noise-04-poisson-10-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 19.487941456658543,
          "ssim": 0.1731976717710495,
          "loss": 0.02929016947746277,
          "seconds": 0.23256463464349508,
          "image": "assets/generated/noise-04-poisson-10-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 26.870643313240933,
          "ssim": 0.5354897975921631,
          "loss": 0.024064570665359497,
          "seconds": 0.8123463969677687,
          "image": "assets/generated/noise-04-poisson-10-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 27.213965765262706,
          "ssim": 0.5553451180458069,
          "loss": 0.023680396378040314,
          "seconds": 1.9302123486995697,
          "image": "assets/generated/noise-04-poisson-10-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 27.551206912977477,
          "ssim": 0.5556089282035828,
          "loss": 0.023205317556858063,
          "seconds": 3.8200153270736337,
          "image": "assets/generated/noise-04-poisson-10-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 27.30171678045153,
          "ssim": 0.529551088809967,
          "loss": 0.02270185574889183,
          "seconds": 7.49658743198961,
          "image": "assets/generated/noise-04-poisson-10-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-04-poisson-25-128-48-full-1000",
      "group": "noise",
      "scene": "04",
      "name": "Portrait",
      "size": 128,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.418050742708147,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.46219099565462,
          "ssim": 0.12915247678756714
        },
        "ZS-N2N": {
          "psnr": 30.514739992409506,
          "ssim": 0.7043051719665527
        },
        "Gaussian blur": {
          "psnr": 27.088222610189167,
          "ssim": 0.4982263743877411
        },
        "Median": {
          "psnr": 24.651271151484995,
          "ssim": 0.3669074475765228
        },
        "Non-local means": {
          "psnr": 31.16846857315096,
          "ssim": 0.7750623822212219
        }
      },
      "images": {
        "clean": "assets/generated/noise-04-poisson-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-04-poisson-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-04-poisson-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-04-poisson-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-04-poisson-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-04-poisson-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-04-poisson-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 17.46219099565462,
          "ssim": 0.12915247678756714,
          "loss": null,
          "seconds": 0.007770960219204426,
          "image": "assets/generated/noise-04-poisson-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 20.744294599762863,
          "ssim": 0.21240109205245972,
          "loss": 0.013831302523612976,
          "seconds": 0.22546376660466194,
          "image": "assets/generated/noise-04-poisson-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.443753856375892,
          "ssim": 0.6537412405014038,
          "loss": 0.009986512362957,
          "seconds": 0.8040737845003605,
          "image": "assets/generated/noise-04-poisson-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 30.01505184273828,
          "ssim": 0.6899579167366028,
          "loss": 0.009780165739357471,
          "seconds": 1.9283669702708721,
          "image": "assets/generated/noise-04-poisson-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 30.51986870758769,
          "ssim": 0.7109348177909851,
          "loss": 0.00959878508001566,
          "seconds": 3.7614599093794823,
          "image": "assets/generated/noise-04-poisson-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 30.514739992409506,
          "ssim": 0.7043051719665527,
          "loss": 0.009361685253679752,
          "seconds": 7.374710524454713,
          "image": "assets/generated/noise-04-poisson-25-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-04-poisson-50-128-48-full-1000",
      "group": "noise",
      "scene": "04",
      "name": "Portrait",
      "size": 128,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.618283497169614,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.460406844058603,
          "ssim": 0.20831048488616943
        },
        "ZS-N2N": {
          "psnr": 32.51909929596135,
          "ssim": 0.793577253818512
        },
        "Gaussian blur": {
          "psnr": 29.673375063534344,
          "ssim": 0.6356050968170166
        },
        "Median": {
          "psnr": 27.512607544551997,
          "ssim": 0.5128863453865051
        },
        "Non-local means": {
          "psnr": 32.6893019134494,
          "ssim": 0.8280027508735657
        }
      },
      "images": {
        "clean": "assets/generated/noise-04-poisson-50-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-04-poisson-50-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-04-poisson-50-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-04-poisson-50-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-04-poisson-50-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-04-poisson-50-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-04-poisson-50-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.460406844058603,
          "ssim": 0.20831048488616943,
          "loss": null,
          "seconds": 0.008676927536725998,
          "image": "assets/generated/noise-04-poisson-50-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 22.166507088651333,
          "ssim": 0.26142749190330505,
          "loss": 0.0078590651974082,
          "seconds": 0.2293993318453431,
          "image": "assets/generated/noise-04-poisson-50-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 30.05599535798855,
          "ssim": 0.6638618111610413,
          "loss": 0.005348629783838987,
          "seconds": 0.8229750217869878,
          "image": "assets/generated/noise-04-poisson-50-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.7743213410387,
          "ssim": 0.7567205429077148,
          "loss": 0.005123875103890896,
          "seconds": 1.9834759971126914,
          "image": "assets/generated/noise-04-poisson-50-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 32.3311522402083,
          "ssim": 0.7853806614875793,
          "loss": 0.0050267851911485195,
          "seconds": 3.872357316315174,
          "image": "assets/generated/noise-04-poisson-50-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.51909929596135,
          "ssim": 0.793577253818512,
          "loss": 0.00492717744782567,
          "seconds": 7.586410015821457,
          "image": "assets/generated/noise-04-poisson-50-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-23-gaussian-10-128-48-full-1000",
      "group": "noise",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 10,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.671030932106078,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 28.1499637263879,
          "ssim": 0.507347583770752
        },
        "ZS-N2N": {
          "psnr": 37.22728346406973,
          "ssim": 0.9083283543586731
        },
        "Gaussian blur": {
          "psnr": 35.003428505154716,
          "ssim": 0.8765459060668945
        },
        "Median": {
          "psnr": 34.386357556440935,
          "ssim": 0.8187582492828369
        },
        "Non-local means": {
          "psnr": 37.97942531881942,
          "ssim": 0.9282441139221191
        }
      },
      "images": {
        "clean": "assets/generated/noise-23-gaussian-10-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-23-gaussian-10-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-23-gaussian-10-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-23-gaussian-10-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-23-gaussian-10-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-23-gaussian-10-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-23-gaussian-10-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 28.1499637263879,
          "ssim": 0.507347583770752,
          "loss": null,
          "seconds": 0.01071758009493351,
          "image": "assets/generated/noise-23-gaussian-10-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 28.01757487796658,
          "ssim": 0.5201736092567444,
          "loss": 0.00172594899777323,
          "seconds": 0.34005952905863523,
          "image": "assets/generated/noise-23-gaussian-10-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.872653588781482,
          "ssim": 0.6007204055786133,
          "loss": 0.0013958958443254232,
          "seconds": 0.9566455697640777,
          "image": "assets/generated/noise-23-gaussian-10-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 34.816492822958885,
          "ssim": 0.8337926268577576,
          "loss": 0.0010677265236154199,
          "seconds": 2.0931154508143663,
          "image": "assets/generated/noise-23-gaussian-10-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 36.54420292191779,
          "ssim": 0.8900371193885803,
          "loss": 0.0009924611076712608,
          "seconds": 3.989602567628026,
          "image": "assets/generated/noise-23-gaussian-10-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 37.22728346406973,
          "ssim": 0.9083283543586731,
          "loss": 0.000956407398916781,
          "seconds": 7.632004217244685,
          "image": "assets/generated/noise-23-gaussian-10-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-23-gaussian-25-128-48-full-1000",
      "group": "noise",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.6131514478474855,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 32.04723959676677,
          "ssim": 0.7964096665382385
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/noise-23-gaussian-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-23-gaussian-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-23-gaussian-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-23-gaussian-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-23-gaussian-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-23-gaussian-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-23-gaussian-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.010827655903995037,
          "image": "assets/generated/noise-23-gaussian-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.48797764929775,
          "ssim": 0.2166072130203247,
          "loss": 0.008456176146864891,
          "seconds": 0.24020067229866982,
          "image": "assets/generated/noise-23-gaussian-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.186632617386735,
          "ssim": 0.6224845051765442,
          "loss": 0.005615917034447193,
          "seconds": 0.8329937430098653,
          "image": "assets/generated/noise-23-gaussian-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.429680380004047,
          "ssim": 0.7576429843902588,
          "loss": 0.005260696168988943,
          "seconds": 1.9998558210209012,
          "image": "assets/generated/noise-23-gaussian-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.898041303811453,
          "ssim": 0.7861611247062683,
          "loss": 0.0051620216108858585,
          "seconds": 3.8554798644036055,
          "image": "assets/generated/noise-23-gaussian-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.04723959676677,
          "ssim": 0.7964096665382385,
          "loss": 0.005059793591499329,
          "seconds": 7.5752149522304535,
          "image": "assets/generated/noise-23-gaussian-25-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-23-gaussian-50-128-48-full-1000",
      "group": "noise",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 50,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.62944027222693,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 14.703021780482967,
          "ssim": 0.07490452378988266
        },
        "ZS-N2N": {
          "psnr": 27.31871228901476,
          "ssim": 0.596653163433075
        },
        "Gaussian blur": {
          "psnr": 24.290562111147317,
          "ssim": 0.35321664810180664
        },
        "Median": {
          "psnr": 21.92900309065041,
          "ssim": 0.23887789249420166
        },
        "Non-local means": {
          "psnr": 30.074953823727046,
          "ssim": 0.783058226108551
        }
      },
      "images": {
        "clean": "assets/generated/noise-23-gaussian-50-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-23-gaussian-50-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-23-gaussian-50-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-23-gaussian-50-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-23-gaussian-50-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-23-gaussian-50-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-23-gaussian-50-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 14.703021780482967,
          "ssim": 0.07490452378988266,
          "loss": null,
          "seconds": 0.007749876938760281,
          "image": "assets/generated/noise-23-gaussian-50-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 19.064733816249117,
          "ssim": 0.14945246279239655,
          "loss": 0.023994211107492447,
          "seconds": 0.2146402858197689,
          "image": "assets/generated/noise-23-gaussian-50-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 26.46250499729293,
          "ssim": 0.5561004281044006,
          "loss": 0.01837664470076561,
          "seconds": 0.7921137409284711,
          "image": "assets/generated/noise-23-gaussian-50-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 27.072844451375108,
          "ssim": 0.6111844182014465,
          "loss": 0.017959021031856537,
          "seconds": 1.9789019785821438,
          "image": "assets/generated/noise-23-gaussian-50-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 27.398082037699076,
          "ssim": 0.623238742351532,
          "loss": 0.01759185455739498,
          "seconds": 3.8527060952037573,
          "image": "assets/generated/noise-23-gaussian-50-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 27.31871228901476,
          "ssim": 0.596653163433075,
          "loss": 0.017159223556518555,
          "seconds": 7.566954121924937,
          "image": "assets/generated/noise-23-gaussian-50-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-23-poisson-10-128-48-full-1000",
      "group": "noise",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "poisson",
      "level": 10,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.626395560801029,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 13.025492050884795,
          "ssim": 0.06068677082657814
        },
        "ZS-N2N": {
          "psnr": 26.4034643876592,
          "ssim": 0.5077702403068542
        },
        "Gaussian blur": {
          "psnr": 22.98647721225238,
          "ssim": 0.3119990825653076
        },
        "Median": {
          "psnr": 20.28814581483494,
          "ssim": 0.20041589438915253
        },
        "Non-local means": {
          "psnr": 28.097206124325915,
          "ssim": 0.7770835757255554
        }
      },
      "images": {
        "clean": "assets/generated/noise-23-poisson-10-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-23-poisson-10-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-23-poisson-10-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-23-poisson-10-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-23-poisson-10-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-23-poisson-10-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-23-poisson-10-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 13.025492050884795,
          "ssim": 0.06068677082657814,
          "loss": null,
          "seconds": 0.00947017315775156,
          "image": "assets/generated/noise-23-poisson-10-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 18.764038652846967,
          "ssim": 0.14605291187763214,
          "loss": 0.03347890451550484,
          "seconds": 0.24122889898717403,
          "image": "assets/generated/noise-23-poisson-10-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 26.006881911991112,
          "ssim": 0.5272703766822815,
          "loss": 0.02698485367000103,
          "seconds": 0.9155798936262727,
          "image": "assets/generated/noise-23-poisson-10-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 26.689420603443217,
          "ssim": 0.5604560971260071,
          "loss": 0.026234883815050125,
          "seconds": 2.03865378908813,
          "image": "assets/generated/noise-23-poisson-10-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 26.815951877506166,
          "ssim": 0.5541597008705139,
          "loss": 0.025504084303975105,
          "seconds": 3.902729836292565,
          "image": "assets/generated/noise-23-poisson-10-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 26.4034643876592,
          "ssim": 0.5077702403068542,
          "loss": 0.024598151445388794,
          "seconds": 7.575916280038655,
          "image": "assets/generated/noise-23-poisson-10-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-23-poisson-25-128-48-full-1000",
      "group": "noise",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "poisson",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.433103575371206,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 17.025800931369247,
          "ssim": 0.1188427209854126
        },
        "ZS-N2N": {
          "psnr": 29.80227025129288,
          "ssim": 0.7098175883293152
        },
        "Gaussian blur": {
          "psnr": 26.76033134733565,
          "ssim": 0.4915964603424072
        },
        "Median": {
          "psnr": 24.450274890336484,
          "ssim": 0.3628420829772949
        },
        "Non-local means": {
          "psnr": 30.669731613570438,
          "ssim": 0.7965866923332214
        }
      },
      "images": {
        "clean": "assets/generated/noise-23-poisson-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-23-poisson-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-23-poisson-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-23-poisson-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-23-poisson-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-23-poisson-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-23-poisson-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 17.025800931369247,
          "ssim": 0.1188427209854126,
          "loss": null,
          "seconds": 0.010613765567541122,
          "image": "assets/generated/noise-23-poisson-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 20.112304868761765,
          "ssim": 0.1804237961769104,
          "loss": 0.015684690326452255,
          "seconds": 0.2441263860091567,
          "image": "assets/generated/noise-23-poisson-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 28.128573940773073,
          "ssim": 0.6045441031455994,
          "loss": 0.011177272535860538,
          "seconds": 0.8371182456612587,
          "image": "assets/generated/noise-23-poisson-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 29.281770738667163,
          "ssim": 0.6829437613487244,
          "loss": 0.01082239206880331,
          "seconds": 1.9590292079374194,
          "image": "assets/generated/noise-23-poisson-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 29.910984297107703,
          "ssim": 0.7097299695014954,
          "loss": 0.010551277548074722,
          "seconds": 3.779122794046998,
          "image": "assets/generated/noise-23-poisson-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 29.80227025129288,
          "ssim": 0.7098175883293152,
          "loss": 0.010358554311096668,
          "seconds": 7.395507723093033,
          "image": "assets/generated/noise-23-poisson-25-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "noise-23-poisson-50-128-48-full-1000",
      "group": "noise",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "poisson",
      "level": 50,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.546475992538035,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.066332518823717,
          "ssim": 0.18938760459423065
        },
        "ZS-N2N": {
          "psnr": 31.620590443637905,
          "ssim": 0.7989721298217773
        },
        "Gaussian blur": {
          "psnr": 29.416015172594005,
          "ssim": 0.6350796222686768
        },
        "Median": {
          "psnr": 27.34000487001827,
          "ssim": 0.511188805103302
        },
        "Non-local means": {
          "psnr": 32.95311199014598,
          "ssim": 0.8607510924339294
        }
      },
      "images": {
        "clean": "assets/generated/noise-23-poisson-50-128-48-full-1000/clean.png",
        "noisy": "assets/generated/noise-23-poisson-50-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/noise-23-poisson-50-128-48-full-1000/denoised.png",
        "error": "assets/generated/noise-23-poisson-50-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/noise-23-poisson-50-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/noise-23-poisson-50-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/noise-23-poisson-50-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.066332518823717,
          "ssim": 0.18938760459423065,
          "loss": null,
          "seconds": 0.006731504574418068,
          "image": "assets/generated/noise-23-poisson-50-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.618925153652985,
          "ssim": 0.2312357872724533,
          "loss": 0.00883745588362217,
          "seconds": 0.23827983532100916,
          "image": "assets/generated/noise-23-poisson-50-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.25029114984088,
          "ssim": 0.6431145668029785,
          "loss": 0.005944191478192806,
          "seconds": 0.8353967126458883,
          "image": "assets/generated/noise-23-poisson-50-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 30.633018509306538,
          "ssim": 0.763052225112915,
          "loss": 0.0056978012435138226,
          "seconds": 1.9631887916475534,
          "image": "assets/generated/noise-23-poisson-50-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.936965811185406,
          "ssim": 0.7930657267570496,
          "loss": 0.005484481807798147,
          "seconds": 3.8621746385470033,
          "image": "assets/generated/noise-23-poisson-50-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 31.620590443637905,
          "ssim": 0.7989721298217773,
          "loss": 0.0054086423479020596,
          "seconds": 7.523299539461732,
          "image": "assets/generated/noise-23-poisson-50-128-48-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "width-23-gaussian-25-128-8-full-1000",
      "group": "width",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 8,
      "variant": "full",
      "params": 835,
      "seconds": 7.2805197183042765,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 24.10137715964886,
          "ssim": 0.34139540791511536
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/width-23-gaussian-25-128-8-full-1000/clean.png",
        "noisy": "assets/generated/width-23-gaussian-25-128-8-full-1000/noisy.png",
        "denoised": "assets/generated/width-23-gaussian-25-128-8-full-1000/denoised.png",
        "error": "assets/generated/width-23-gaussian-25-128-8-full-1000/error.png",
        "gaussian-blur": "assets/generated/width-23-gaussian-25-128-8-full-1000/gaussian-blur.png",
        "median": "assets/generated/width-23-gaussian-25-128-8-full-1000/median.png",
        "non-local-means": "assets/generated/width-23-gaussian-25-128-8-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.009573787450790405,
          "image": "assets/generated/width-23-gaussian-25-128-8-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 18.39749136656352,
          "ssim": 0.1775500625371933,
          "loss": 0.015619304962456226,
          "seconds": 0.2640652675181627,
          "image": "assets/generated/width-23-gaussian-25-128-8-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 19.46219195136039,
          "ssim": 0.1806340217590332,
          "loss": 0.011708848178386688,
          "seconds": 0.8266372354701161,
          "image": "assets/generated/width-23-gaussian-25-128-8-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 20.24865683963563,
          "ssim": 0.18211449682712555,
          "loss": 0.009750507771968842,
          "seconds": 1.889670410193503,
          "image": "assets/generated/width-23-gaussian-25-128-8-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 20.99608171540988,
          "ssim": 0.20193158090114594,
          "loss": 0.008832013234496117,
          "seconds": 3.7045149272307754,
          "image": "assets/generated/width-23-gaussian-25-128-8-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 24.10137715964886,
          "ssim": 0.34139540791511536,
          "loss": 0.006957364734262228,
          "seconds": 7.255392704159021,
          "image": "assets/generated/width-23-gaussian-25-128-8-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "width-23-gaussian-25-128-16-full-1000",
      "group": "width",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 16,
      "variant": "full",
      "params": 2819,
      "seconds": 7.418661088682711,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 31.384911089713047,
          "ssim": 0.7468981742858887
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/width-23-gaussian-25-128-16-full-1000/clean.png",
        "noisy": "assets/generated/width-23-gaussian-25-128-16-full-1000/noisy.png",
        "denoised": "assets/generated/width-23-gaussian-25-128-16-full-1000/denoised.png",
        "error": "assets/generated/width-23-gaussian-25-128-16-full-1000/error.png",
        "gaussian-blur": "assets/generated/width-23-gaussian-25-128-16-full-1000/gaussian-blur.png",
        "median": "assets/generated/width-23-gaussian-25-128-16-full-1000/median.png",
        "non-local-means": "assets/generated/width-23-gaussian-25-128-16-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.007372234016656876,
          "image": "assets/generated/width-23-gaussian-25-128-16-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 20.200522588242848,
          "ssim": 0.18199674785137177,
          "loss": 0.00984763354063034,
          "seconds": 0.2980072470381856,
          "image": "assets/generated/width-23-gaussian-25-128-16-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 21.263340278963522,
          "ssim": 0.20854134857654572,
          "loss": 0.008567682467401028,
          "seconds": 0.8770236857235432,
          "image": "assets/generated/width-23-gaussian-25-128-16-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 27.524400885506143,
          "ssim": 0.5032678246498108,
          "loss": 0.005917747039347887,
          "seconds": 1.9905129773542285,
          "image": "assets/generated/width-23-gaussian-25-128-16-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 30.583531872481604,
          "ssim": 0.6980338096618652,
          "loss": 0.005449782125651836,
          "seconds": 3.8132035676389933,
          "image": "assets/generated/width-23-gaussian-25-128-16-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 31.384911089713047,
          "ssim": 0.7468981742858887,
          "loss": 0.005316694732755423,
          "seconds": 7.396870423108339,
          "image": "assets/generated/width-23-gaussian-25-128-16-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "width-23-gaussian-25-128-24-full-1000",
      "group": "width",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 24,
      "variant": "full",
      "params": 5955,
      "seconds": 7.511520732194185,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 32.08448553201858,
          "ssim": 0.7912356853485107
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/width-23-gaussian-25-128-24-full-1000/clean.png",
        "noisy": "assets/generated/width-23-gaussian-25-128-24-full-1000/noisy.png",
        "denoised": "assets/generated/width-23-gaussian-25-128-24-full-1000/denoised.png",
        "error": "assets/generated/width-23-gaussian-25-128-24-full-1000/error.png",
        "gaussian-blur": "assets/generated/width-23-gaussian-25-128-24-full-1000/gaussian-blur.png",
        "median": "assets/generated/width-23-gaussian-25-128-24-full-1000/median.png",
        "non-local-means": "assets/generated/width-23-gaussian-25-128-24-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.01014115009456873,
          "image": "assets/generated/width-23-gaussian-25-128-24-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 20.298349835801588,
          "ssim": 0.18252511322498322,
          "loss": 0.009681783616542816,
          "seconds": 0.281116733327508,
          "image": "assets/generated/width-23-gaussian-25-128-24-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 22.349498152089808,
          "ssim": 0.24540257453918457,
          "loss": 0.007808243855834007,
          "seconds": 0.8959882073104382,
          "image": "assets/generated/width-23-gaussian-25-128-24-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 29.864804586970564,
          "ssim": 0.6507198214530945,
          "loss": 0.005557009018957615,
          "seconds": 2.0067057562991977,
          "image": "assets/generated/width-23-gaussian-25-128-24-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.581403761099267,
          "ssim": 0.7617447972297668,
          "loss": 0.00527337659150362,
          "seconds": 3.856929291971028,
          "image": "assets/generated/width-23-gaussian-25-128-24-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.08448553201858,
          "ssim": 0.7912356853485107,
          "loss": 0.005172406788915396,
          "seconds": 7.482013867236674,
          "image": "assets/generated/width-23-gaussian-25-128-24-full-1000/step-1000.png"
        }
      ]
    },
    {
      "id": "width-23-gaussian-25-128-48-full-1000",
      "group": "width",
      "scene": "23",
      "name": "Parrots",
      "size": 128,
      "noise": "gaussian",
      "level": 25,
      "seed": 42,
      "steps": 1000,
      "width": 48,
      "variant": "full",
      "params": 22275,
      "seconds": 7.487486820667982,
      "device": "Tesla V100S-PCIE-32GB",
      "scores": {
        "Noisy": {
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828
        },
        "ZS-N2N": {
          "psnr": 32.093197367879945,
          "ssim": 0.7962088584899902
        },
        "Gaussian blur": {
          "psnr": 29.573469769706186,
          "ssim": 0.6251270771026611
        },
        "Median": {
          "psnr": 27.609872260392866,
          "ssim": 0.49842655658721924
        },
        "Non-local means": {
          "psnr": 34.34054191242851,
          "ssim": 0.878836452960968
        }
      },
      "images": {
        "clean": "assets/generated/width-23-gaussian-25-128-48-full-1000/clean.png",
        "noisy": "assets/generated/width-23-gaussian-25-128-48-full-1000/noisy.png",
        "denoised": "assets/generated/width-23-gaussian-25-128-48-full-1000/denoised.png",
        "error": "assets/generated/width-23-gaussian-25-128-48-full-1000/error.png",
        "gaussian-blur": "assets/generated/width-23-gaussian-25-128-48-full-1000/gaussian-blur.png",
        "median": "assets/generated/width-23-gaussian-25-128-48-full-1000/median.png",
        "non-local-means": "assets/generated/width-23-gaussian-25-128-48-full-1000/non-local-means.png"
      },
      "history": [
        {
          "step": 0,
          "psnr": 20.307589642207716,
          "ssim": 0.18070697784423828,
          "loss": null,
          "seconds": 0.007276826538145542,
          "image": "assets/generated/width-23-gaussian-25-128-48-full-1000/step-0.png"
        },
        {
          "step": 25,
          "psnr": 21.48797764929775,
          "ssim": 0.21660716831684113,
          "loss": 0.008456176146864891,
          "seconds": 0.20950932800769806,
          "image": "assets/generated/width-23-gaussian-25-128-48-full-1000/step-25.png"
        },
        {
          "step": 100,
          "psnr": 29.25473784625214,
          "ssim": 0.6226111650466919,
          "loss": 0.005627493839710951,
          "seconds": 0.8189847869798541,
          "image": "assets/generated/width-23-gaussian-25-128-48-full-1000/step-100.png"
        },
        {
          "step": 250,
          "psnr": 31.419458472024292,
          "ssim": 0.7576885223388672,
          "loss": 0.005262682214379311,
          "seconds": 1.932942689396441,
          "image": "assets/generated/width-23-gaussian-25-128-48-full-1000/step-250.png"
        },
        {
          "step": 500,
          "psnr": 31.928390462535617,
          "ssim": 0.7877299189567566,
          "loss": 0.005144545342773199,
          "seconds": 3.7935053976252675,
          "image": "assets/generated/width-23-gaussian-25-128-48-full-1000/step-500.png"
        },
        {
          "step": 1000,
          "psnr": 32.093197367879945,
          "ssim": 0.7962088584899902,
          "loss": 0.00505364453420043,
          "seconds": 7.431903745979071,
          "image": "assets/generated/width-23-gaussian-25-128-48-full-1000/step-1000.png"
        }
      ]
    }
  ],
  "cpuReference": {
    "scene": "23",
    "steps": 3000,
    "seconds": 358.09446110000135,
    "psnr": 29.968955332761332
  }
};
